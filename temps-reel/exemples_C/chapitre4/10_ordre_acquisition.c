/*
 * 10_ordre_acquisition.c — Chapitre 4, section 5.1 : correction de l'exemple 1.
 *
 * Ordre global M1 < M2 : les deux threads verrouillent M1 puis M2.
 * L'attente circulaire devient impossible : le programme se termine toujours.
 */
#include <stdio.h>
#include <pthread.h>
#include <unistd.h>

pthread_mutex_t M1 = PTHREAD_MUTEX_INITIALIZER;
pthread_mutex_t M2 = PTHREAD_MUTEX_INITIALIZER;

void *thread1(void *arg)
{
    (void)arg;
    pthread_mutex_lock(&M1);
    printf("T1 : verrouillage de M1\n");
    sleep(1);
    pthread_mutex_lock(&M2);
    printf("T1 : verrouillage de M2\n");
    printf("T1 : utilisation des ressources\n");
    pthread_mutex_unlock(&M2);
    pthread_mutex_unlock(&M1);
    return NULL;
}

void *thread2(void *arg)
{
    (void)arg;
    pthread_mutex_lock(&M1);          /* même ordre que T1 */
    printf("T2 : verrouillage de M1\n");
    sleep(1);
    pthread_mutex_lock(&M2);
    printf("T2 : verrouillage de M2\n");
    printf("T2 : utilisation des ressources\n");
    pthread_mutex_unlock(&M2);
    pthread_mutex_unlock(&M1);
    return NULL;
}

int main(void)
{
    pthread_t T1, T2;
    setvbuf(stdout, NULL, _IONBF, 0);
    pthread_create(&T1, NULL, thread1, NULL);
    pthread_create(&T2, NULL, thread2, NULL);
    pthread_join(T1, NULL);
    pthread_join(T2, NULL);
    pthread_mutex_destroy(&M1);
    pthread_mutex_destroy(&M2);
    printf("\nTerminé : aucun interblocage possible avec l'ordre M1 -> M2.\n");
    return 0;
}
