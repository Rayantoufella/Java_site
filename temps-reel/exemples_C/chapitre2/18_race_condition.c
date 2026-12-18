/*
 * 18_race_condition.c — Chapitre 2, section 7 : data race.
 *
 * Deux threads incrémentent la même variable sans protection. L'opération
 * compteur++ se décompose en lire / calculer / écrire : des incrémentations
 * peuvent être perdues. Le résultat final est en général inférieur à 200000
 * et peut varier d'une exécution à l'autre.
 */
#include <pthread.h>
#include <stdio.h>

#define NB_TOURS 100000
int compteur = 0;

void *incrementer(void *arg)
{
    (void)arg;
    for (int i = 0; i < NB_TOURS; i++)
        compteur++;
    return NULL;
}

int main(void)
{
    pthread_t t1, t2;

    pthread_create(&t1, NULL, incrementer, NULL);
    pthread_create(&t2, NULL, incrementer, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);

    printf("Attendu : %d\n", 2 * NB_TOURS);
    printf("Compteur final : %d\n", compteur);
    return 0;
}
