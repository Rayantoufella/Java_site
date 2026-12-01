/*
 * 08_interblocage_semaphores.c — Chapitre 4, section 3.2 : exemple 2 du cours.
 *
 * S1 et S2 initialisés à 1 (ressources uniques).
 * T1 : sem_wait(S1) puis S2 ; T2 : sem_wait(S2) puis S1  ->  même cycle.
 */
#include <stdio.h>
#include <pthread.h>
#include <semaphore.h>
#include <unistd.h>
#include <stdatomic.h>

sem_t S1, S2;
atomic_int termines = 0;

void *thread1(void *arg)
{
    (void)arg;
    sem_wait(&S1);
    printf("T1 : acquisition de S1\n");
    sleep(1);
    printf("T1 : attente de S2\n");
    sem_wait(&S2);
    printf("T1 : utilisation des ressources\n");
    sem_post(&S2);
    sem_post(&S1);
    atomic_fetch_add(&termines, 1);
    return NULL;
}

void *thread2(void *arg)
{
    (void)arg;
    sem_wait(&S2);
    printf("T2 : acquisition de S2\n");
    sleep(1);
    printf("T2 : attente de S1\n");
    sem_wait(&S1);
    printf("T2 : utilisation des ressources\n");
    sem_post(&S1);
    sem_post(&S2);
    atomic_fetch_add(&termines, 1);
    return NULL;
}

int main(void)
{
    pthread_t T1, T2;
    setvbuf(stdout, NULL, _IONBF, 0);

    if (sem_init(&S1, 0, 1) != 0 || sem_init(&S2, 0, 1) != 0) {
        perror("sem_init");
        return 1;
    }
    pthread_create(&T1, NULL, thread1, NULL);
    pthread_create(&T2, NULL, thread2, NULL);

    for (int i = 0; i < 30 && atomic_load(&termines) < 2; i++)
        usleep(100000);

    if (atomic_load(&termines) < 2) {
        printf("\n*** INTERBLOCAGE ***\n");
        printf("T1 détient S1 et attend S2 ; T2 détient S2 et attend S1.\n");
        printf("Les deux sem_wait() restent bloqués.\n");
        return 1;
    }
    pthread_join(T1, NULL);
    pthread_join(T2, NULL);
    sem_destroy(&S1);
    sem_destroy(&S2);
    printf("\nPas d'interblocage cette fois.\n");
    return 0;
}
