import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Scissors, Clock, MapPin, Star } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Scissors className="h-6 w-6" />
              <span className="text-xl font-semibold tracking-tight">Gabriel Barber</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="#servicos"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Serviços
              </Link>
              <Link
                href="#sobre"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Sobre
              </Link>
              <Link
                href="#contato"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Contato
              </Link>
            </nav>
            <Link href="/agendamento">
              <Button className="text-sm">Agendar Horário</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-background pointer-events-none" />
        <div className="container mx-auto px-4 lg:px-8 py-24 md:py-32 relative">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-balance">
              Estilo e elegância
              <br />
              <span className="text-muted-foreground">em cada corte</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Transforme sua aparência com os melhores profissionais da cidade. Agende online e garanta seu horário.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link href="/agendamento">
                <Button size="lg" className="w-full sm:w-auto text-base">
                  Agendar Agora
                </Button>
              </Link>
              <Link href="#servicos">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-base bg-transparent">
                  Ver Serviços
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
            <div className="text-center space-y-2">
              <div className="text-5xl font-bold">5+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Anos de Experiência</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-5xl font-bold">2000+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Clientes Satisfeitos</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-5xl font-bold">4.9</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Avaliação Média</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-24 md:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Nossos Serviços</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Oferecemos uma variedade completa de serviços de barbearia com qualidade premium
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { name: "Corte Masculino", price: "R$ 45", duration: "30 min" },
              { name: "Barba Completa", price: "R$ 35", duration: "20 min" },
              { name: "Corte + Barba", price: "R$ 70", duration: "50 min" },
              { name: "Degradê", price: "R$ 50", duration: "35 min" },
              { name: "Platinado", price: "R$ 120", duration: "2h" },
              { name: "Sobrancelha", price: "R$ 20", duration: "15 min" },
            ].map((service, i) => (
              <div
                key={i}
                className="border border-border rounded-lg p-6 hover:border-foreground transition-colors group"
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{service.duration}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-2xl font-bold">{service.price}</span>
                    <Link href="/agendamento">
                      <Button variant="ghost" size="sm" className="group-hover:bg-accent">
                        Agendar
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Sobre a Gabriel Barber</h2>
              <div className="space-y-4 text-muted-foreground text-lg">
                <p className="text-pretty">
                  Com mais de 5 anos de experiência, a Gabriel Barber se consolidou como referência em cortes masculinos
                  modernos e tratamento de barba na cidade.
                </p>
                <p className="text-pretty">
                  Nossa equipe é formada por profissionais qualificados que estão sempre atualizados com as últimas
                  tendências e técnicas do mercado.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-foreground" />
                  <span className="text-sm font-medium">Profissionais Qualificados</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-foreground" />
                  <span className="text-sm font-medium">Produtos Premium</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-foreground" />
                  <span className="text-sm font-medium">Ambiente Moderno</span>
                </div>
              </div>
            </div>
            <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
              <img
                src="/modern-barber-shop-interior-with-chairs-and-mirror.jpg"
                alt="Interior da barbearia"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-24 md:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Onde Estamos</h2>
            <p className="text-lg text-muted-foreground">Visite nossa barbearia ou agende online</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="space-y-6 p-8 border border-border rounded-lg">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <MapPin className="h-6 w-6 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Endereço</h3>
                    <p className="text-muted-foreground">
                      Rua das Flores, 123
                      <br />
                      Centro - São Paulo, SP
                      <br />
                      CEP: 01234-567
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock className="h-6 w-6 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Horário de Funcionamento</h3>
                    <p className="text-muted-foreground">
                      Segunda a Sexta: 9h - 20h
                      <br />
                      Sábado: 9h - 18h
                      <br />
                      Domingo: Fechado
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center p-8 border border-border rounded-lg bg-muted/30">
              <div className="text-center space-y-4">
                <h3 className="text-2xl font-bold">Pronto para agendar?</h3>
                <p className="text-muted-foreground">Reserve seu horário de forma rápida e prática</p>
                <Link href="/agendamento">
                  <Button size="lg" className="w-full">
                    Agendar Horário
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Scissors className="h-5 w-5" />
              <span className="font-semibold">Gabriel Barber</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 Gabriel Barber. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
