/*
 * 15_pthread_join.c — Chapitre 2, section 6 : créer puis attendre un thread.
 *
 * pthread_join() bloque main jusqu'à la fin du thread : la phrase
 * « Fin du programme. » s'affiche donc toujours après le message du thread.
 */
#include <pthread.h>
#include <stdio.h>
#include <unistd.h>

void *travail(void *arg)
{
    (void)arg;
    printf("Bonjour depuis le thread !\n");
    return NULL;
}

int main(void)
{
    pthread_t th;
    pthread_create(&th, NULL, travail, NULL);
    pthread_join(th, NULL);
    printf("Fin du programme.\n");
    return 0;
}
