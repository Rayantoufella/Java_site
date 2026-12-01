CC     = gcc
CFLAGS = -Wall -Wextra -O0 -pthread

PROGS = 07_interblocage_mutex 08_interblocage_semaphores 09_interblocage_indirect \
        10_ordre_acquisition 11_trylock 12_timedlock

all: $(PROGS)

%: %.c
	$(CC) $(CFLAGS) $< -o $@

clean:
	rm -f $(PROGS)

.PHONY: all clean
