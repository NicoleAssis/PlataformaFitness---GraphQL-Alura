import { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Textarea from '../ui/Textarea'
import RadioGroup from '../ui/RadioGroup'

function NewPostForm({ onSubmit, onCancel, loading }) {
  const [formData, setFormData] = useState({
    tempo: '',
    distancia: '',
    ritmo: '',
    calorias: '',
    
    elevacao: '',
    bpm: '',
    descricao: '',
    tipoTreino: 'corrida'
  })

  const handleChange = (field) => (e) => {
    // Garante que pegamos o valor correto independente de ser um evento ou valor direto
    const value = e?.target ? e.target.value : e
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Opcional: Adicionar uma validação básica aqui antes do submit
    if (!formData.tempo || !formData.distancia) {
      alert("Por favor, preencha o tempo e a distância.")
      return
    }
    onSubmit?.(formData)
  }

  const workoutTypes = [
    { value: 'caminhada', label: 'Caminhada' },
    { value: 'corrida', label: 'Corrida' }
  ]

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-brand-graphite">Nova postagem</h2>
        <button
          type="button"
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Tempo e Distância */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Tempo (minutos)"
            placeholder="Ex: 30"
            value={formData.tempo}
            onChange={handleChange('tempo')}
            type="number"
            required
          />
          <Input
            label="Distância (km)"
            placeholder="Ex: 5.0"
            value={formData.distancia}
            onChange={handleChange('distancia')}
            type="text" // Usar text se quiser aceitar ponto/vírgula
            required
          />
        </div>

        {/* Ritmo e Calorias */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Ritmo (Pace)"
            placeholder="6'00''/km"
            value={formData.ritmo}
            onChange={handleChange('ritmo')}
          />
          <Input
            label="Calorias (kcal)"
            placeholder="Ex: 300"
            value={formData.calorias}
            onChange={handleChange('calorias')}
            type="number"
          />
        </div>

        {/* Elevação e BPM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Elevação (m)"
            placeholder="Ex: 50"
            value={formData.elevacao}
            onChange={handleChange('elevacao')}
            type="number"
          />
          <Input
            label="Frequência Cardíaca (BPM)"
            placeholder="Ex: 140"
            value={formData.bpm}
            onChange={handleChange('bpm')}
            type="number"
          />
        </div>

        <RadioGroup
          name="tipoTreino"
          label="Tipo de Treino"
          options={workoutTypes}
          value={formData.tipoTreino}
          onChange={handleChange('tipoTreino')}
        />

        <Textarea
          label="Descrição"
          placeholder="Como foi o treino hoje?"
          value={formData.descricao}
          onChange={handleChange('descricao')}
          rows={4}
        />

        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            className="flex-1"
            disabled={loading}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            className={`flex-1 bg-brand-green-lime text-brand-graphite font-bold 
              ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-brand-green-medium'}`}
            disabled={loading}
          >
            {loading ? 'Enviando...' : 'Publicar Treino'}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default NewPostForm