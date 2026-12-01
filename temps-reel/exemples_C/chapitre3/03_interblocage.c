/*
 * 03_interblocage.c — Section 2.5 : limite des mutex -> INTERBLOCAGE (deadlock).
 *
 *   ./03_interblocage          T1 prend A puis B, T2 prend B puis A  -> se fige
 *   ./03_interblocage ordre    les deux prennent A puis B (ordre global) -> OK
 *
 * Le programme principal surveille les threads pendant 2 s : s'ils ne
 * terminent pas, il affiche le diagnostic et quitte (sinon il serait figé
 * pour toujours).
 */
#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include <pthread.h>
#include <stdatomic.h>

pthread_mutex_t A = PTHREAD_MUTEX_INITIALIZER;
pthread_mutex_t B = PTHREAD_MUTEX_INITIALIZER;
int ordre_global = 0;
atomic_int termines = 0;

void *thread1(void *arg)
{
    (void)arg;
    pthread_mutex_lock(&A);
    printf("T1 : je détiens A, je demande B...\n");
    usleep(100000);                 /* laisse le temps à T2 de prendre son 1er verrou */
    pthread_mutex_lock(&B);
    printf("T1 : je détiens A et B -> travail\n");
    pthread_mutex_unlock(&B);
    pthread_mutex_unlock(&A);
    atomic_fetch_add(&termines, 1);
    return NULL;
}

void *thread2(void *arg)
{
    (void)arg;
    pthread_mutex_t *premier = ordre_global ? &A : &B;   /* ordre global : A puis B */
    pthread_mutex_t *second  = ordre_global ? &B : &A;   /* ordre inversé : B puis A */

    pthread_mutex_lock(premier);
    printf("T2 : je détiens %s, je demande %s...\n",
           ordre_global ? "A" : "B", ordre_global ? "B" : "A");
    usleep(100000);
    pthread_mutex_lock(second);
    printf("T2 : je détiens A et B -> travail\n");
    pthread_mutex_unlock(second);
    pthread_mutex_unlock(premier);
    atomic_fetch_add(&termines, 1);
    return NULL;
}

int main(int argc, char **argv)
{
    ordre_global = (argc > 1 && strcmp(argv[1], "ordre") == 0);
    printf("Mode : %s\n\n", ordre_global ? "ORDRE GLOBAL (A puis B partout)"
                                         : "ORDRE INVERSÉ (T1: A->B, T2: B->A)");

    pthread_t t1, t2;
    pthread_create(&t1, NULL, thread1, NULL);
    pthread_create(&t2, NULL, thread2, NULL);

    for (int i = 0; i < 20 && atomic_load(&termines) < 2; i++)
        usleep(100000);             /* surveille pendant 2 s maximum */

    if (atomic_load(&termines) < 2) {
        printf("\n*** INTERBLOCAGE ***\n");
        printf("T1 attend B (détenu par T2) et T2 attend A (détenu par T1).\n");
        printf("Cycle d'attente : personne ne peut avancer.\n");
        printf("Relancez avec : ./03_interblocage ordre\n");
        return 1;                   /* quitter le processus termine aussi les threads */
    }

    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("\nOK : les deux threads ont terminé, pas d'interblocage.\n");
    return 0;
}
