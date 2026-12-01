/*
 * 09_interblocage_indirect.c — Chapitre 4, section 3.3.
 *
 * fonction_A() verrouille M1 puis appelle fonction_B(), qui demande M2.
 * fonction_C() verrouille M2 puis appelle fonction_D(), qui demande M1.
 * Chaque fonction semble correcte ; leur combinaison crée un cycle.
 */
#include <stdio.h>
#include <pthread.h>
#include <unistd.h>
#include <stdatomic.h>

pthread_mutex_t M1 = PTHREAD_MUTEX_INITIALIZER;
pthread_mutex_t M2 = PTHREAD_MUTEX_INITIALIZER;
atomic_int termines = 0;

void fonction_B(void)
{
    printf("  X > fonction_B : demande M2\n");
    pthread_mutex_lock(&M2);
    printf("  X > fonction_B : M2 obtenu\n");
    pthread_mutex_unlock(&M2);
}

void fonction_A(void)
{
    pthread_mutex_lock(&M1);
    printf("X > fonction_A : M1 verrouillé\n");
    usleep(200000);
    fonction_B();
    pthread_mutex_unlock(&M1);
}

void fonction_D(void)
{
    printf("  Y > fonction_D : demande M1\n");
    pthread_mutex_lock(&M1);
    printf("  Y > fonction_D : M1 obtenu\n");
    pthread_mutex_unlock(&M1);
}

void fonction_C(void)
{
    pthread_mutex_lock(&M2);
    printf("Y > fonction_C : M2 verrouillé\n");
    usleep(200000);
    fonction_D();
    pthread_mutex_unlock(&M2);
}

void *thread_X(void *arg) { (void)arg; fonction_A(); atomic_fetch_add(&termines, 1); return NULL; }
void *thread_Y(void *arg) { (void)arg; fonction_C(); atomic_fetch_add(&termines, 1); return NULL; }

int main(void)
{
    pthread_t X, Y;
    setvbuf(stdout, NULL, _IONBF, 0);
    pthread_create(&X, NULL, thread_X, NULL);
    pthread_create(&Y, NULL, thread_Y, NULL);

    for (int i = 0; i < 20 && atomic_load(&termines) < 2; i++)
        usleep(100000);

    if (atomic_load(&termines) < 2) {
        printf("\n*** INTERBLOCAGE INDIRECT ***\n");
        printf("Pile de X : fonction_A (tient M1) -> fonction_B (attend M2)\n");
        printf("Pile de Y : fonction_C (tient M2) -> fonction_D (attend M1)\n");
        printf("=> Il faut analyser le programme entier, pas chaque fonction seule.\n");
        return 1;
    }
    pthread_join(X, NULL);
    pthread_join(Y, NULL);
    printf("\nPas d'interblocage cette fois.\n");
    return 0;
}
