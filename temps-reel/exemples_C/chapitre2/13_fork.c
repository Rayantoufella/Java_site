/*
 * 13_fork.c — Chapitre 2, section 5 : créer un processus avec fork().
 *
 * Le père reçoit le PID du fils ; le fils reçoit 0. Les deux processus
 * possèdent ensuite des espaces mémoire séparés.
 */
#include <stdio.h>
#include <sys/types.h>
#include <unistd.h>

int main(void)
{
    pid_t pid = fork();

    if (pid < 0) {
        perror("fork");
        return 1;
    }
    if (pid == 0) {
        printf("Fils : PID = %d\n", getpid());
    } else {
        printf("Père : PID = %d, fils = %d\n", getpid(), pid);
    }
    return 0;
}
