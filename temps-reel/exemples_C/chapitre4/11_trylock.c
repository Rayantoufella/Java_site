/*
 * 11_trylock.c — Chapitre 4, section 5.2 : stratégie avec pthread_mutex_trylock().
 *
 * T1 exécute traitement() (code du cours) : il prend M1, essaie M2 avec trylock,
 * et s'il échoue (EBUSY) il LIBÈRE M1 avant de réessayer.
 * T2 prend les mutex dans l'ordre inverse (M2 puis M1) avec des lock bloquants.
 * Grâce à la libération de M1, il n'y a pas d'interblocage.
 */
#include <stdio.h>
#include <errno.h>
#include <string.h>
#include <pthread.h>
#include <unistd.h>

pthread_mutex_t M1 = PTHREAD_MUTEX_INITIALIZER;
pthread_mutex_t M2 = PTHREAD_MUTEX_INITIALIZER;

void traitement(void)
{
    while (1)
    {
        pthread_mutex_lock(&M1);
        int rc = pthread_mutex_trylock(&M2);
        if (rc == 0)
        {
            /* Les deux mutex sont acquis */
            printf("T1 : Traitement en cours (M1 + M2)\n");
            pthread_mutex_unlock(&M2);
            pthread_mutex_unlock(&M1);
            break;
        }
        /* M2 indisponible : libération de M1 */
        printf("T1 : trylock(M2) = %s -> je libère M1 et je réessaie\n", rc == EBUSY ? "EBUSY" : strerror(rc));
        pthread_mutex_unlock(&M1);
        sleep(1);
    }
}

void *thread1(void *arg)
{
    (void)arg;
    usleep(100000);                 /* laisse T2 prendre M2 d'abord */
    traitement();
    return NULL;
}

void *thread2(void *arg)
{
    (void)arg;
    pthread_mutex_lock(&M2);
    printf("T2 : M2 verrouillé\n");
    usleep(300000);
    printf("T2 : demande M1\n");
    pthread_mutex_lock(&M1);        /* possible car T1 relâche M1 */
    printf("T2 : M1 + M2 -> travail\n");
    pthread_mutex_unlock(&M1);
    pthread_mutex_unlock(&M2);
    return NULL;
}

int main(void)
{
    pthread_t T1, T2;
    setvbuf(stdout, NULL, _IONBF, 0);
    pthread_create(&T2, NULL, thread2, NULL);
    pthread_create(&T1, NULL, thread1, NULL);
    pthread_join(T1, NULL);
    pthread_join(T2, NULL);
    printf("\nTerminé : T1 ne garde jamais M1 en attendant M2 (possession et attente cassée).\n");
    return 0;
}
