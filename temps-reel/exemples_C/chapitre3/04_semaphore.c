/*
 * 04_semaphore.c — Section 3.3 : limiter l'accès à DEUX ressources.
 *
 * 5 threads veulent utiliser une ressource, mais il n'en existe que 2.
 * Le sémaphore est initialisé à 2 : au plus 2 threads l'utilisent en même temps,
 * les autres attendent dans sem_wait().
 */
#include <stdio.h>
#include <unistd.h>
#include <pthread.h>
#include <semaphore.h>

#define NB_THREADS    5
#define NB_RESSOURCES 2

sem_t sem;

void *utiliser(void *arg)
{
    int id = *(int *)arg;
    int libres;

    printf("Thread %d : je demande une ressource\n", id);
    sem_wait(&sem);                         /* compteur - 1 (ou attente si 0) */

    sem_getvalue(&sem, &libres);
    printf("Thread %d :   >>> j'UTILISE une ressource (encore libres : %d)\n", id, libres);
    sleep(1);                               /* simule l'utilisation */
    printf("Thread %d :   <<< je rends la ressource\n", id);

    sem_post(&sem);                         /* compteur + 1 (réveille un thread en attente) */
    return NULL;
}

int main(void)
{
    pthread_t th[NB_THREADS];
    int id[NB_THREADS];

    sem_init(&sem, 0, NB_RESSOURCES);       /* 0 = partagé entre threads du même processus */

    for (int i = 0; i < NB_THREADS; i++) {
        id[i] = i + 1;
        pthread_create(&th[i], NULL, utiliser, &id[i]);
    }
    for (int i = 0; i < NB_THREADS; i++)
        pthread_join(th[i], NULL);

    sem_destroy(&sem);
    printf("Terminé : jamais plus de %d threads en même temps.\n", NB_RESSOURCES);
    return 0;
}
