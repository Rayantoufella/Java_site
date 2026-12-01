/*
 * 01_data_race.c — Section 1.1 du cours : pourquoi synchroniser ?
 *
 * Deux threads incrémentent la même variable SANS protection.
 * compteur++ = lire + calculer + écrire  -> les étapes s'entremêlent
 * -> des incrémentations sont perdues (data race = comportement indéfini).
 *
 * Compilation : make 01_data_race   (ou : gcc -O0 -pthread 01_data_race.c -o 01_data_race)
 */
#include <stdio.h>
#include <pthread.h>

#define N 1000000

int compteur = 0;               /* variable partagée, NON protégée */

void *incrementer(void *arg)
{
    (void)arg;
    for (int i = 0; i < N; i++)
        compteur++;             /* <-- section critique non protégée ! */
    return NULL;
}

int main(void)
{
    pthread_t t1, t2;

    pthread_create(&t1, NULL, incrementer, NULL);
    pthread_create(&t2, NULL, incrementer, NULL);

    pthread_join(t1, NULL);
    pthread_join(t2, NULL);

    printf("Compteur final  : %d\n", compteur);
    printf("Valeur attendue : %d\n", 2 * N);
    if (compteur != 2 * N)
        printf("=> %d incrémentations PERDUES (data race)\n", 2 * N - compteur);
    return 0;
}
