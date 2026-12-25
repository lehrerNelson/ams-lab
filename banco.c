#include <stdio.h>
#include <time.h>
#include <unistd.h>

int main(void) {
    setvbuf(stdout, NULL, _IOLBF, 0);
    printf("banco: servico em C iniciado\n");
    for (;;) {
        FILE *arquivo = fopen("/dados/banco.log", "a");
        if (arquivo != NULL) {
            fprintf(arquivo, "%ld banco ativo\n", (long)time(NULL));
            fclose(arquivo);
        }
        printf("banco: ativo, registro gravado em /dados/banco.log\n");
        sleep(30);
    }
    return 0;
}
