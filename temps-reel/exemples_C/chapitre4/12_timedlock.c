/*
 * 12_timedlock.c — Chapitre 4, section 5.3 : pthread_mutex_timedlock().
 *
 * Un « détenteur » garde le mutex pendant une durée donnée.
 * Le thread du cours attend au maximum 2 s (échéance ABSOLUE, CLOCK_REALTIME).
 *   Scénario 1 : détenteur 3 s -> ETIMEDOUT
 *   Scénario 2 : détenteur 1 s -> acquis avec succès
 */
#include <stdio.h>
#include <errno.h>
#include <time.h>
#include <pthread.h>
#include <unistd.h>

pthread_mutex_t mutex = PTHREAD_MUTEX_INITIALIZER;

void *thread_function(void *arg)
{
    (void)arg;
    struct timespec limite;
    clock_gettime(CLOCK_REALTIME, &limite);
    limite.tv_sec += 2;                          /* date limite = maintenant + 2 s */

    int ret = pthread_mutex_timedlock(&mutex, &limite);
    if (ret == 0)
    {
        printf("  Mutex acquis avec succes\n");
        /* Section critique */
        pthread_mutex_unlock(&mutex);
    }
    else if (ret == ETIMEDOUT)
    {
        printf("  Delai depasse : mutex indisponible (ETIMEDOUT)\n");
    }
    else
    {
        printf("  Erreur lors du verrouillage : %d\n", ret);
    }
    return NULL;
}

void *detenteur(void *arg)
{
    int duree = *(int *)arg;
    pthread_mutex_lock(&mutex);
    printf("  Détenteur : je garde le mutex %d s\n", duree);
    sleep(duree);
    pthread_mutex_unlock(&mutex);
    printf("  Détenteur : mutex libéré\n");
    return NULL;
}

static void scenario(int duree)
{
    pthread_t d, t;
    pthread_create(&d, NULL, detenteur, &duree);
    usleep(100000);                              /* le détenteur prend le mutex d'abord */
    pthread_create(&t, NULL, thread_function, NULL);
    pthread_join(t, NULL);
    pthread_join(d, NULL);
}

int main(void)
{
    setvbuf(stdout, NULL, _IONBF, 0);
    printf("Scénario 1 : le mutex est gardé 3 s, on accepte d'attendre 2 s\n");
    scenario(3);
    printf("\nScénario 2 : le mutex est gardé 1 s, on accepte d'attendre 2 s\n");
    scenario(1);
    return 0;
}
