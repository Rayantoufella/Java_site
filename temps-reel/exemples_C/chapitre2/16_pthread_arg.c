/*
 * 16_pthread_arg.c — Chapitre 2, section 6 : passer un entier à un thread.
 *
 * Un thread reçoit un void *. On transmet l'adresse d'un int, puis on caste
 * et on déréférence dans la fonction. L'entier doit rester vivant jusqu'au join.
 */
#include <pthread.h>
#include <stdio.h>

void *afficher(void *arg)
{
    int id = *(int *)arg;
    printf("Thread : id = %d\n", id);
    return NULL;
}

int main(void)
{
    pthread_t th;
    int id = 42;

    pthread_create(&th, NULL, afficher, &id);
    pthread_join(th, NULL);
    return 0;
}
