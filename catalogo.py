import json

with open("plantas.json", "r", encoding="utf-8") as arquivo:
    biodiversidade_de_plantas = json.load(arquivo)

def buscar_especie_planta(nome):

    for especie in biodiversidade_de_plantas:

        if especie["nome_popular"].lower() == nome.lower():

            return especie

    return None

def buscar_especie_por_nome_cientifico(nome_cientifico):

    for especie in biodiversidade_de_plantas:

        if especie["nome_cientifico"] is not None:

            if especie["nome_cientifico"].lower() == nome_cientifico.lower():

                return especie

    return None

def obter_todas_as_plantas():
    return biodiversidade_de_plantas
