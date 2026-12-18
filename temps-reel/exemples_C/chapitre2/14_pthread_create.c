/*
 * 14_pthread_create.c — Chapitre 2, section 6 : créer un thread.
 *
 * pthread_exit() termine le thread principal sans tuer les autres threads :
 * le processus reste vivant jusqu'à ce que le thread créé se termine.
 */
#include <pthread.h>
#include <stdio.h>

void *bonjour(void *arg)
{
    (void)arg;
    printf("Bonjour depuis un thread !\n");
    return NULL;
}

int main(void)
{
    pthread_t th;

    if (pthread_create(&th, NULL, bonjour, NULL) != 0) {
        fprintf(stderr, "Échec de pthread_create\n");
        return 1;
    }
    pthread_exit(NULL);
}
