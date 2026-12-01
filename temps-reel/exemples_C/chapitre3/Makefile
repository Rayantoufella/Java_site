# -O0 pour que la data race de 01 soit bien visible
CC     = gcc
CFLAGS = -Wall -Wextra -O0 -pthread

PROGS = 01_data_race 02_mutex 03_interblocage 04_semaphore 05_producteur_consommateur 06_atomique

all: $(PROGS)

%: %.c
	$(CC) $(CFLAGS) $< -o $@

clean:
	rm -f $(PROGS)

.PHONY: all clean
