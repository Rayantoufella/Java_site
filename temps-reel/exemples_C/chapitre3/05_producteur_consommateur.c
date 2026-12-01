/*
 * 05_producteur_consommateur.c — Section 4.4 : variables de condition.
 *
 * Tampon circulaire de taille TAILLE protégé par un mutex.
 *   non_vide : le consommateur attend qu'il y ait au moins 1 élément
 *   non_plein: le producteur attend qu'il y ait au moins 1 place
 * Règle d'or : TOUJOURS tester la condition dans un while.
 */
#include <stdio.h>
#include <unistd.h>
#include <pthread.h>

#define TAILLE    3
#define NB_ITEMS 10

int tampon[TAILLE];
int nb = 0, tete = 0, queue = 0;

pthread_mutex_t mutex     = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t  non_vide  = PTHREAD_COND_INITIALIZER;
pthread_cond_t  non_plein = PTHREAD_COND_INITIALIZER;

void *producteur(void *arg)
{
    (void)arg;
    for (int i = 1; i <= NB_ITEMS; i++) {
        pthread_mutex_lock(&mutex);
        while (nb == TAILLE)                        /* tampon plein -> attendre */
            pthread_cond_wait(&non_plein, &mutex);

        tampon[queue] = i;
        queue = (queue + 1) % TAILLE;
        nb++;
        printf("Producteur  : dépose %2d   (nb = %d)\n", i, nb);

        pthread_cond_signal(&non_vide);             /* il y a au moins 1 élément */
        pthread_mutex_unlock(&mutex);
        usleep(50000);
    }
    return NULL;
}

void *consommateur(void *arg)
{
    (void)arg;
    for (int i = 0; i < NB_ITEMS; i++) {
        pthread_mutex_lock(&mutex);
        while (nb == 0)                             /* tampon vide -> attendre */
            pthread_cond_wait(&non_vide, &mutex);   /* libère le mutex pendant l'attente */

        int v = tampon[tete];
        tete = (tete + 1) % TAILLE;
        nb--;
        printf("Consommateur: retire %2d   (nb = %d)\n", v, nb);

        pthread_cond_signal(&non_plein);            /* il y a au moins 1 place */
        pthread_mutex_unlock(&mutex);
        usleep(120000);                             /* consomme plus lentement */
    }
    return NULL;
}

int main(void)
{
    pthread_t p, c;
    pthread_create(&p, NULL, producteur, NULL);
    pthread_create(&c, NULL, consommateur, NULL);
    pthread_join(p, NULL);
    pthread_join(c, NULL);
    printf("Terminé : %d éléments produits et consommés.\n", NB_ITEMS);
    return 0;
}
