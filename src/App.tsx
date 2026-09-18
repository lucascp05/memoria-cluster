import { useState } from 'react'

function App() {
  const [numeroSecreto, setNumeroSecreto] = useState(() =>
    Math.floor(Math.random() * 100) + 1,
  )

  const [palpite, setPalpite] = useState('')
  const [mensagem, setMensagem] = useState(
    'Tente adivinhar um número entre 1 e 100!',
  )
  const [tentativas, setTentativas] = useState(0)
  const [venceu, setVenceu] = useState(false)

  function verificarPalpite() {
    const numero = Number(palpite)

    if (!numero || numero < 1 || numero > 100) {
      setMensagem('Digite um número entre 1 e 100.')
      return
    }

    const novasTentativas = tentativas + 1
    setTentativas(novasTentativas)

    if (numero === numeroSecreto) {
      setMensagem(`🎉 Acertou! O número era ${numeroSecreto}.`)
      setVenceu(true)
    } else if (numero < numeroSecreto) {
      setMensagem('📈 O número secreto é maior!')
    } else {
      setMensagem('📉 O número secreto é menor!')
    }

    setPalpite('')
  }

  function novoJogo() {
    setNumeroSecreto(Math.floor(Math.random() * 100) + 1)
    setPalpite('')
    setMensagem('Tente adivinhar um número entre 1 e 100!')
    setTentativas(0)
    setVenceu(false)
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8 text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">
          🎯 Acerte o Número
        </h1>

        <p className="text-slate-600 mb-6">
          Descubra o número secreto entre 1 e 100.
        </p>

        <div className="bg-slate-100 rounded-xl p-5 mb-6">
          <p className="text-lg font-semibold text-slate-800">
            {mensagem}
          </p>
        </div>

        <input
          type="number"
          min="1"
          max="100"
          value={palpite}
          onChange={(e) => setPalpite(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              verificarPalpite()
            }
          }}
          disabled={venceu}
          placeholder="Digite seu palpite"
          className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-lg text-center outline-none focus:border-blue-500 mb-4"
        />

        <button
          onClick={verificarPalpite}
          disabled={venceu}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-bold py-3 rounded-xl transition mb-4"
        >
          Verificar palpite
        </button>

        <p className="text-slate-600 mb-5">
          Tentativas: <strong>{tentativas}</strong>
        </p>

        {venceu && (
          <button
            onClick={novoJogo}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition"
          >
            🔄 Jogar novamente
          </button>
        )}
      </div>
    </div>
  )
}

export default App