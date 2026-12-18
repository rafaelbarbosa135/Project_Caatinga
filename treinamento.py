
from pathlib import Path

# Diretório principal do dataset
DIRETORIO_DATASET = Path("dataset")

# Divisões do dataset
DIVISOES = ["train", "validation", "test"]

# Classes de plantas
CLASSES = [
    "mandacaru",
    "xique_xique",
    "coroa_de_frade",
    "palma_forrageira"
]


def verificar_dataset():

    for divisao in DIVISOES:

        diretorio = DIRETORIO_DATASET / divisao

        print(f"\n{divisao.upper()}")

        for classe in CLASSES:

            pasta = diretorio / classe

            if pasta.exists():

                quantidade = len([
                    arquivo for arquivo in pasta.iterdir()
                    if arquivo.is_file()
                ])

                print(f"{classe}: {quantidade} imagens")

            else:

                print(f"{classe}: pasta não encontrada")


if __name__ == "__main__":
    verificar_dataset()







