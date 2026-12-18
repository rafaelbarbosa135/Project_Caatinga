from flask import Flask, render_template, request
from catalogo import obter_todas_as_plantas, buscar_especie_planta, buscar_especie_por_nome_cientifico

app = Flask(__name__)

biodiversidade_de_plantas = obter_todas_as_plantas()

# Primeira rota

@app.route("/")

def pagina_inicial():
    return render_template("index.html", plantas=biodiversidade_de_plantas)


# Segunda rota

@app.route("/planta/<nome>")

def pagina_especie(nome):

    especie = buscar_especie_planta(nome)

    if especie is None:
        return "Espécie não encontrada.", 404

    return render_template("planta.html", especie=especie)

# Terceira rota

@app.route("/buscar")

def buscar():

    nome = request.args.get("nome", "").strip()

    especie = buscar_especie_planta(nome)

    if especie is None:
        especie = buscar_especie_por_nome_cientifico(nome)

    if especie is None:
        return "Espécie não encontrada.", 404

    return render_template("planta.html", especie=especie)


# inicialização do servidor
if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
