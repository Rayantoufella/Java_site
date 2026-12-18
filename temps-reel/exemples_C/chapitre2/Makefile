CC     = gcc
CFLAGS = -Wall -Wextra -O0 -pthread

PROGS = 13_fork 14_pthread_create 15_pthread_join 16_pthread_arg \
        17_pthreads_multiples 18_race_condition

all: $(PROGS)

%: %.c
	$(CC) $(CFLAGS) $< -o $@

clean:
	rm -f $(PROGS)

.PHONY: all clean
