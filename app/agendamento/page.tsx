"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Calendar, Clock } from "lucide-react"
import Link from "next/link"

const services = [
  { id: "corte", name: "Corte Masculino", price: 45, duration: 30 },
  { id: "barba", name: "Barba Completa", price: 35, duration: 20 },
  { id: "corte-barba", name: "Corte + Barba", price: 70, duration: 50 },
  { id: "degrade", name: "Degradê", price: 50, duration: 35 },
  { id: "platinado", name: "Platinado", price: 120, duration: 120 },
  { id: "sobrancelha", name: "Sobrancelha", price: 20, duration: 15 },
]

const timeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
]

export default function AgendamentoPage() {
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState("")
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")

  const selectedServiceData = services.find((s) => s.id === selectedService)

  const handleCheckout = () => {
    if (!selectedService || !selectedDate || !selectedTime || !name || !phone) {
      alert("Por favor, preencha todos os campos")
      return
    }

    const service = services.find((s) => s.id === selectedService)
    const message = `Olá! Gostaria de agendar:\n\n*Serviço:* ${service?.name}\n*Data:* ${new Date(selectedDate).toLocaleDateString("pt-BR")}\n*Horário:* ${selectedTime}\n*Nome:* ${name}\n*Telefone:* ${phone}\n*Valor:* R$ ${service?.price}`

    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const getTomorrowDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split("T")[0]
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="text-sm font-medium">Voltar</span>
            </Link>
            <span className="text-sm font-medium text-muted-foreground">Passo {step} de 3</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 lg:px-8 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Agende seu Horário</h1>
            <p className="text-muted-foreground">Preencha os dados abaixo para realizar seu agendamento</p>
          </div>

          {/* Step 1: Escolher Serviço */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Escolha o Serviço</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {services.map((service) => (
                  <Card
                    key={service.id}
                    className={`p-6 cursor-pointer transition-all hover:border-foreground ${
                      selectedService === service.id ? "border-foreground bg-muted/50" : ""
                    }`}
                    onClick={() => setSelectedService(service.id)}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{service.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <Clock className="h-4 w-4" />
                          <span>{service.duration} min</span>
                        </div>
                      </div>
                      <span className="text-2xl font-bold">R$ {service.price}</span>
                    </div>
                  </Card>
                ))}
              </div>
              <div className="flex justify-end pt-4">
                <Button size="lg" onClick={() => setStep(2)} disabled={!selectedService}>
                  Continuar
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Escolher Data e Horário */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Escolha Data e Horário</h2>

              <Card className="p-6 bg-muted/30">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Serviço Selecionado</p>
                    <p className="font-semibold text-lg">{selectedServiceData?.name}</p>
                  </div>
                  <p className="text-2xl font-bold">R$ {selectedServiceData?.price}</p>
                </div>
              </Card>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="date" className="text-base font-semibold flex items-center gap-2 mb-3">
                    <Calendar className="h-5 w-5" />
                    Selecione a Data
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    min={getTomorrowDate()}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="text-base"
                  />
                </div>

                {selectedDate && (
                  <div>
                    <Label className="text-base font-semibold flex items-center gap-2 mb-3">
                      <Clock className="h-5 w-5" />
                      Selecione o Horário
                    </Label>
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                      {timeSlots.map((time) => (
                        <Button
                          key={time}
                          variant={selectedTime === time ? "default" : "outline"}
                          className="w-full"
                          onClick={() => setSelectedTime(time)}
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-4 pt-4">
                <Button variant="outline" size="lg" onClick={() => setStep(1)}>
                  Voltar
                </Button>
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={() => setStep(3)}
                  disabled={!selectedDate || !selectedTime}
                >
                  Continuar
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Dados Pessoais */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Seus Dados</h2>

              <Card className="p-6 bg-muted/30 space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Serviço</p>
                    <p className="font-semibold">{selectedServiceData?.name}</p>
                  </div>
                  <p className="text-xl font-bold">R$ {selectedServiceData?.price}</p>
                </div>
                <div className="flex gap-8 text-sm pt-2 border-t border-border">
                  <div>
                    <p className="text-muted-foreground">Data</p>
                    <p className="font-medium">{new Date(selectedDate).toLocaleDateString("pt-BR")}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Horário</p>
                    <p className="font-medium">{selectedTime}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Duração</p>
                    <p className="font-medium">{selectedServiceData?.duration} min</p>
                  </div>
                </div>
              </Card>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-base">
                    Nome Completo
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Seu nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-base">
                    Telefone (WhatsApp)
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(11) 99999-9999"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-2"
                  />
                </div>
              </div>

              <Card className="p-6 bg-muted/30">
                <p className="text-sm text-muted-foreground text-center">
                  Ao confirmar, você será redirecionado para o WhatsApp para finalizar seu agendamento
                </p>
              </Card>

              <div className="flex gap-4">
                <Button variant="outline" size="lg" onClick={() => setStep(2)}>
                  Voltar
                </Button>
                <Button size="lg" className="flex-1" onClick={handleCheckout}>
                  Confirmar no WhatsApp
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
