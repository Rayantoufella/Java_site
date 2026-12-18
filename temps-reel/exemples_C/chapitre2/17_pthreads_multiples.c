/*
 * 17_pthreads_multiples.c — Chapitre 2, section 6 : trois threads.
 *
 * Chaque thread reçoit l'adresse de sa propre case id[i]. L'ordre des
 * affichages dépend de l'ordonnanceur et n'est pas garanti.
 */
#include <pthread.h>
#include <stdio.h>

void *afficher(void *arg)
{
    int id = *(int *)arg;
    printf("Thread %d : id = %d\n", id, id);
    return NULL;
}

int main(void)
{
    pthread_t threads[3];
    int id[3] = {1, 2, 3};

    for (int i = 0; i < 3; i++)
        pthread_create(&threads[i], NULL, afficher, &id[i]);

    for (int i = 0; i < 3; i++)
        pthread_join(threads[i], NULL);
    return 0;
}
