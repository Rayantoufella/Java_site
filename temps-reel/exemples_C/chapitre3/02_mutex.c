/*
 * 02_mutex.c — Section 2.3 du cours : protection d'un compteur par un mutex.
 *
 * Même programme que 01, mais compteur++ est entouré de lock/unlock.
 * Résultat toujours correct : 200000.
 */
#include <stdio.h>
#include <pthread.h>

int compteur = 0;
pthread_mutex_t mutex = PTHREAD_MUTEX_INITIALIZER;

void *incrementer(void *arg)
{
    (void)arg;
    for (int i = 0; i < 100000; i++) {
        pthread_mutex_lock(&mutex);     /* 1. prendre le verrou      */
        compteur++;                     /* 2. section critique COURTE */
        pthread_mutex_unlock(&mutex);   /* 3. rendre le verrou        */
    }
    return NULL;
}

int main(void)
{
    pthread_t t1, t2;

    if (pthread_create(&t1, NULL, incrementer, NULL) != 0 ||
        pthread_create(&t2, NULL, incrementer, NULL) != 0) {
        fprintf(stderr, "Erreur pthread_create\n");
        return 1;
    }

    pthread_join(t1, NULL);
    pthread_join(t2, NULL);

    printf("Compteur final  : %d\n", compteur);
    printf("Valeur attendue : 200000\n");

    pthread_mutex_destroy(&mutex);
    return 0;
}
