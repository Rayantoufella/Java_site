/*
 * 07_interblocage_mutex.c — Chapitre 4, section 3.1 : exemple 1 du cours.
 *
 * T1 verrouille M1 puis demande M2 ; T2 verrouille M2 puis demande M1.
 * Le code des threads est celui du cours. Seule différence : au lieu de
 * pthread_join() (qui bloquerait pour toujours), le main surveille les
 * threads pendant 3 s et affiche le diagnostic s'ils ne finissent pas.
 */
#include <stdio.h>
#include <pthread.h>
#include <unistd.h>
#include <stdatomic.h>

pthread_mutex_t M1 = PTHREAD_MUTEX_INITIALIZER;
pthread_mutex_t M2 = PTHREAD_MUTEX_INITIALIZER;
atomic_int termines = 0;

void *thread1(void *arg)
{
    (void)arg;
    pthread_mutex_lock(&M1);
    printf("T1 : verrouillage de M1\n");
    sleep(1);
    printf("T1 : attente de M2\n");
    pthread_mutex_lock(&M2);
    printf("T1 : utilisation de M1 et M2\n");
    pthread_mutex_unlock(&M2);
    pthread_mutex_unlock(&M1);
    atomic_fetch_add(&termines, 1);
    return NULL;
}

void *thread2(void *arg)
{
    (void)arg;
    pthread_mutex_lock(&M2);
    printf("T2 : verrouillage de M2\n");
    sleep(1);
    printf("T2 : attente de M1\n");
    pthread_mutex_lock(&M1);
    printf("T2 : utilisation de M1 et M2\n");
    pthread_mutex_unlock(&M1);
    pthread_mutex_unlock(&M2);
    atomic_fetch_add(&termines, 1);
    return NULL;
}

int main(void)
{
    pthread_t T1, T2;
    setvbuf(stdout, NULL, _IONBF, 0);       /* affichage immédiat */

    pthread_create(&T1, NULL, thread1, NULL);
    pthread_create(&T2, NULL, thread2, NULL);

    for (int i = 0; i < 30 && atomic_load(&termines) < 2; i++)
        usleep(100000);                      /* surveille 3 s maximum */

    if (atomic_load(&termines) < 2) {
        printf("\n*** INTERBLOCAGE ***\n");
        printf("T1 détient M1 et attend M2 ; T2 détient M2 et attend M1.\n");
        printf("Avec pthread_join(), le programme resterait figé pour toujours.\n");
        return 1;
    }
    pthread_join(T1, NULL);
    pthread_join(T2, NULL);
    printf("\nPas d'interblocage cette fois (ordonnancement favorable).\n");
    return 0;
}
