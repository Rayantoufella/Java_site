/*
 * 06_atomique.c — Section 5.2 : compteur atomique (C11 <stdatomic.h>).
 *
 * atomic_fetch_add() fait lire + ajouter + écrire en une opération indivisible.
 * Pas besoin de mutex pour UNE variable simple.
 */
#include <stdio.h>
#include <pthread.h>
#include <stdatomic.h>

atomic_int compteur = 0;

void *incrementer(void *arg)
{
    (void)arg;
    for (int i = 0; i < 100000; i++)
        atomic_fetch_add(&compteur, 1);
    return NULL;
}

int main(void)
{
    pthread_t t1, t2;
    pthread_create(&t1, NULL, incrementer, NULL);
    pthread_create(&t2, NULL, incrementer, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);

    printf("Compteur final : %d\n", atomic_load(&compteur));
    return 0;
}
