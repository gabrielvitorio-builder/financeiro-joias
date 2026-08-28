import React, { useState, useMemo } from "react";
import {
  Home, Wallet, Popcorn, Package, BarChart3, Bell, Plus, Search,
  ChevronDown, X, Pencil, Trash2, Eye, ArrowUpRight, ArrowDownRight,
  AlertTriangle, CheckCircle2, TrendingUp, Gem, ArrowLeft, ChevronRight,
  Banknote, CreditCard, QrCode, Clock, HelpCircle, Info, ArrowDownUp,
  ChevronLeft, Sparkles
} from "lucide-react";
import {
  ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, PieChart, Pie, Cell, BarChart
} from "recharts";

/* ============================================================
   TOKENS
   ============================================================ */
const COLORS = {
  ink: "#171425",
  inkSoft: "#4B4763",
  canvas: "#F6F5FA",
  panel: "#FFFFFF",
  border: "#E7E4F0",
  primary: "#3B3486",
  primarySoft: "#EDEBFA",
  gold: "#C89B3C",
  goldSoft: "#F8EFDA",
  emerald: "#237A57",
  emeraldSoft: "#E3F3EA",
  coral: "#C64A3D",
  coralSoft: "#FBE9E6",
  amber: "#B8863A",
  amberSoft: "#FBF0DD",
  slate: "#6E6B85",
};

const CATEGORY_COLORS = {
  "Oferta": "#8B7FD1",
  "Doação": "#4FA0C4",
  "Reembolso CNPJ": "#5B8DB8",
  "Cantina": "#C89B3C",
  "Lanche": "#E0954C",
  "Caixa": "#6C63B5",
  "Presente": "#D46FA0",
  "Decoração": "#B0559C",
  "Projeto": "#4F9E8C",
  "Culto Especial Pais": "#7C6FCB",
  "Outros": "#8A8F98",
};

const CATEGORIES = ["Oferta", "Doação", "Reembolso CNPJ", "Cantina", "Lanche", "Caixa", "Presente", "Decoração", "Projeto", "Culto Especial Pais", "Outros"];
const ACCOUNTS = ["Dinheiro", "PIX", "Cartão", "A receber", "Outro"];

/* ============================================================
   FORMATTERS
   ============================================================ */
const fmtMoney = (v) => {
  const sign = v < 0 ? "-" : "";
  return `${sign}R$ ${Math.abs(v).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
const fmtPct = (v) => `${v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
const fmtDate = (iso) => {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};
const monthLabel = (iso) => {
  const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
  const [y, m] = iso.split("-");
  return `${months[parseInt(m, 10) - 1]}/${y.slice(2)}`;
};

/* ============================================================
   MOCK DATA — PRODUCTS (catálogo de produtos das cantinas)
   ============================================================ */
const PRODUCTS_RAW = [
  {
    id: "prod-espetinho", name: "Espetinho", category: "Cantina", unit: "unidade",
    cost: 386.40, yieldQty: 100, salePrice: 10.00,
    ingredients: [
      { name: "Frango", cost: 63.00 }, { name: "Carne", cost: 154.00 },
      { name: "Linguiça", cost: 86.00 }, { name: "Alumínio", cost: 15.60 },
      { name: "Carvão", cost: 60.00 }, { name: "Espeto", cost: 5.80 },
    ],
  },
  {
    id: "prod-lanche", name: "Lanche", category: "Lanche", unit: "unidade",
    cost: 214.11, yieldQty: 50, salePrice: 10.00,
    ingredients: [
      { name: "Linguiça", cost: 86.00 }, { name: "Maionese", cost: 19.47 },
      { name: "Alho", cost: 5.27 }, { name: "Tomate", cost: 15.72 },
      { name: "Vinagre", cost: 2.19 }, { name: "Pimentão verde", cost: 12.09 },
      { name: "Pimentão amarelo", cost: 11.22 }, { name: "Coentro", cost: 8.00 },
      { name: "Cebola", cost: 14.17 }, { name: "Pão (custo incluso)", cost: 39.98 },
    ],
  },
  {
    id: "prod-caldo", name: "Caldo", category: "Cantina", unit: "cambuca",
    cost: 192.48, yieldQty: 15, salePrice: 10.00,
    ingredients: [
      { name: "Embalagem", cost: 15.25 }, { name: "Charque", cost: 44.70 },
      { name: "Linguiça", cost: 35.11 }, { name: "Bacon", cost: 30.26 },
      { name: "Abóbora", cost: 38.83 }, { name: "Temperos + pimentão", cost: 24.33 },
      { name: "Coentro", cost: 4.00 },
    ],
  },
  {
    id: "prod-bolo", name: "Bolo", category: "Cantina", unit: "fatia",
    cost: 130.13, yieldQty: 30, salePrice: 18.00,
    ingredients: [
      { name: "Ovo", cost: 13.80 }, { name: "Chocolate", cost: 15.90 },
      { name: "Farinha", cost: 22.90 }, { name: "Leite condensado", cost: 32.34 },
      { name: "Creme de leite", cost: 15.90 }, { name: "Chantilly", cost: 24.90 },
      { name: "Fermento", cost: 4.39 },
    ],
  },
  {
    id: "prod-mousse", name: "Mousse", category: "Cantina", unit: "unidade",
    cost: 131.40, yieldQty: 31, salePrice: 8.00,
    ingredients: [
      { name: "Maracujá", cost: 67.56 }, { name: "Leite condensado", cost: 43.12 },
      { name: "Creme de leite", cost: 20.72 },
    ],
  },
  {
    id: "prod-refris", name: "Refris", category: "Cantina", unit: "unidade",
    cost: 107.28, yieldQty: 72, salePrice: 3.00, ingredients: [],
  },
  {
    id: "prod-aguas", name: "Águas", category: "Cantina", unit: "unidade",
    cost: 37.80, yieldQty: 36, salePrice: 3.00, ingredients: [],
  },
  {
    id: "prod-sucos", name: "Sucos", category: "Cantina", unit: "copo",
    cost: 101.39, yieldQty: 56, salePrice: 10.00,
    ingredients: [
      { name: "Abacaxi", cost: 31.96 }, { name: "Goiaba", cost: 28.00 },
      { name: "Manga", cost: 31.43 }, { name: "Outros insumos", cost: 10.00 },
    ],
  },
  {
    id: "prod-salada", name: "Salada de fruta", category: "Cantina", unit: "pote",
    cost: 112.89, yieldQty: 42, salePrice: 10.00,
    ingredients: [
      { name: "Uva", cost: 22.58 }, { name: "Mamão", cost: 18.81 },
      { name: "Melão", cost: 22.58 }, { name: "Morango", cost: 22.58 },
      { name: "Banana", cost: 13.55 }, { name: "Manga", cost: 12.79 },
    ],
  },
  {
    id: "prod-torta", name: "Torta", category: "Cantina", unit: "fatia",
    cost: 0, yieldQty: 20, salePrice: 10.00, ingredients: [],
  },
];

function calcProduct(p) {
  const revenue = p.yieldQty * p.salePrice;
  const profit = revenue - p.cost;
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0;
  const unitCost = p.yieldQty > 0 ? p.cost / p.yieldQty : 0;
  const unitProfit = p.salePrice - unitCost;
  const breakeven = p.salePrice > 0 ? p.cost / p.salePrice : 0;
  return { ...p, revenue, profit, margin, unitCost, unitProfit, breakeven };
}

/* ============================================================
   MOCK DATA — TRANSACTIONS (histórico real fornecido)
   accountRaw: valor original da planilha (para auditoria)
   inferred: true quando a conta foi deduzida da descrição
   ============================================================ */
let _tid = 0;
const T = (date, description, category, account, type, amount, extra = {}) => {
  _tid += 1;
  return { id: `tx-${String(_tid).padStart(3, "0")}`, date, description, category, account, type, amount, responsible: null, notes: null, ...extra };
};

const TRANSACTIONS_SEED = [
  T("2026-02-07", "Oferta das crianças 2025", "Oferta", "Dinheiro", "Entrada", 58.05),
  T("2026-02-08", "Doação – Laysla", "Doação", "Dinheiro", "Entrada", 20.00),
  T("2026-02-08", "Reembolso pastora (dez)", "Reembolso CNPJ", "Dinheiro", "Entrada", 87.00),
  T("2026-02-15", "Lanche - tia kler (pão com mortadela)", "Lanche", "Dinheiro", "Saída", 20.00),
  T("2026-02-15", "Estoque - tio gabs (pipoca e suco)", "Lanche", "Dinheiro", "Saída", 20.00),
  T("2026-04-19", "Dinheiro caixa", "Caixa", "PIX", "Entrada", 200.00),
  T("2026-04-20", "Presente Érica", "Presente", "PIX", "Saída", 89.00),
  T("2026-05-02", "Cantina (salgados)", "Cantina", "PIX", "Saída", 175.00, { eventId: "evt-salgados" }),
  T("2026-05-03", "Cantina (salgados)", "Cantina", "Dinheiro", "Entrada", 71.00, { eventId: "evt-salgados" }),
  T("2026-05-03", "Cantina (salgados)", "Cantina", "PIX", "Entrada", 119.00, { eventId: "evt-salgados" }),
  T("2026-05-03", "Cantina (salgados)", "Cantina", "PIX", "Entrada", 170.00, { eventId: "evt-salgados" }),
  T("2026-05-06", "Insumos para cantina (caldo)", "Cantina", "Dinheiro", "Saída", 91.00, { eventId: "evt-caldo-canjica", productId: "prod-caldo" }),
  T("2026-05-06", "Insumos para cantina (caldo)", "Cantina", "PIX", "Saída", 29.46, { eventId: "evt-caldo-canjica", productId: "prod-caldo" }),
  T("2026-05-08", "Insumos para cantina (caldo)", "Cantina", "Dinheiro", "Saída", 29.54, { eventId: "evt-caldo-canjica", productId: "prod-caldo" }),
  T("2026-05-08", "Embalagens (pra cantina)", "Cantina", "PIX", "Saída", 25.75, { eventId: "evt-caldo-canjica" }),
  T("2026-05-08", "Decoração culto especial mães", "Decoração", "PIX", "Saída", 47.70),
  T("2026-05-10", "Cantina (caldo) (dinheiro)", "Cantina", "Dinheiro", "Entrada", 88.00, { eventId: "evt-caldo-canjica", productId: "prod-caldo" }),
  T("2026-05-10", "Cantina (caldo) (pix)", "Cantina", "PIX", "Entrada", 180.00, { eventId: "evt-caldo-canjica", productId: "prod-caldo" }),
  T("2026-05-10", "Cantina (caldo) (cartão - notinha)", "Cantina", "PIX", "Entrada", 206.00, { eventId: "evt-caldo-canjica", productId: "prod-caldo", historicalNote: "Descrição indica pagamento em cartão, porém a planilha original registrou a conta como PIX." }),
  T("2026-05-11", "Venda a preço de custo do caldo (meta)", "Cantina", "PIX", "Entrada", 30.00, { eventId: "evt-caldo-canjica", productId: "prod-caldo" }),
  T("2026-05-17", "Doação - Ana Maria", "Doação", "Dinheiro", "Entrada", 20.00),
  T("2026-05-30", "Lanche - tia kler (bolinho)", "Lanche", "PIX", "Saída", 28.00),
  T("2026-05-31", "Cantina (salgados)", "Cantina", "Dinheiro", "Saída", 175.00, { eventId: "evt-salgados-mai31" }),
  T("2026-05-31", "Cantina (salgados)", "Cantina", "Dinheiro", "Entrada", 98.00, { eventId: "evt-salgados-mai31" }),
  T("2026-05-31", "Cantina (salgados)", "Cantina", "PIX", "Entrada", 182.00, { eventId: "evt-salgados-mai31" }),
  T("2026-05-31", "Cantina (salgados) (NOTINHA)", "Cantina", "Não informado", "Entrada", 49.00, { eventId: "evt-salgados-mai31", inconsistent: true, historicalNote: "Registro histórico: a planilha original informou a conta/formato igual ao tipo de movimentação ('Entrada'). Mantido como recebido, sem correção silenciosa." }),
  T("2026-06-12", "Nuggets", "Lanche", "Não informado", "Saída", 50.00, { inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-06-28", "Refri", "Lanche", "Não informado", "Saída", 17.00, { inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-06-30", "Doação", "Doação", "Não informado", "Entrada", 400.00, { inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-06-30", "Insumos (Tenda)", "Cantina", "Não informado", "Saída", 82.50, { eventId: "evt-vendas-sede", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-06-30", "Insumos (Semar)", "Cantina", "Não informado", "Saída", 237.12, { eventId: "evt-vendas-sede", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-07-01", "Embalagens (café e suco)", "Cantina", "Não informado", "Saída", 156.00, { eventId: "evt-vendas-sede", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-07-01", "Embalagens (kler)", "Cantina", "Não informado", "Saída", 162.40, { eventId: "evt-vendas-sede", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-07-02", "Coentro", "Cantina", "Não informado", "Saída", 15.96, { eventId: "evt-vendas-sede", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-07-02", "Insumos (shibata)", "Cantina", "Não informado", "Saída", 488.40, { eventId: "evt-vendas-sede", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-07-02", "Insumos (shibata)", "Cantina", "Não informado", "Saída", 42.79, { eventId: "evt-vendas-sede", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-07-02", "Insumos (rossi)", "Cantina", "Não informado", "Saída", 204.17, { eventId: "evt-vendas-sede", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-07-02", "Carne + frango (boi bom)", "Cantina", "Não informado", "Saída", 217.00, { eventId: "evt-vendas-sede", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-07-10", "Vendas sede pix", "Cantina", "PIX", "Entrada", 911.00, { eventId: "evt-vendas-sede", inferred: true, historicalNote: "Conta inferida a partir da descrição ('pix'); a planilha original repetia o tipo de movimentação na coluna de conta." }),
  T("2026-07-10", "Vendas sede (cartão)", "Cantina", "A receber", "Entrada", 1367.00, { eventId: "evt-vendas-sede", receivableId: "rec-vendas-sede-cartao", inferred: true, historicalNote: "Registrado como 'a receber': valor de cartão ainda não considerado dinheiro disponível em caixa." }),
  T("2026-08-01", "Vendas sede (dinheiro papel)", "Cantina", "Dinheiro", "Entrada", 560.00, { eventId: "evt-vendas-sede", inferred: true, historicalNote: "Conta inferida a partir da descrição ('dinheiro papel')." }),
  T("2026-08-01", "Vendas sede (dinheiro moeda)", "Cantina", "Dinheiro", "Entrada", 36.40, { eventId: "evt-vendas-sede", inferred: true, historicalNote: "Conta inferida a partir da descrição ('dinheiro moeda')." }),
  T("2026-08-06", "Cantina (churras)", "Cantina", "Não informado", "Saída", 276.72, { eventId: "evt-espetinho-mousse", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-08-06", "Cantina (Mousse)", "Cantina", "Não informado", "Saída", 31.88, { eventId: "evt-espetinho-mousse", productId: "prod-mousse", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-08-06", "Cozinhando com Jesus", "Projeto", "Não informado", "Saída", 22.16, { inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-08-07", "Mousse kler", "Cantina", "Não informado", "Saída", 71.95, { eventId: "evt-espetinho-mousse", productId: "prod-mousse", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-08-07", "Lembranças - Culto Especial Pais", "Culto Especial Pais", "Não informado", "Saída", 103.90, { inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-08-07", "Gasolina Yuri sede", "Cantina", "Não informado", "Saída", 50.00, { eventId: "evt-espetinho-mousse", inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-08-08", "Cozinhando com Jesus (sorvete)", "Lanche", "Não informado", "Saída", 60.00, { inconsistent: true, historicalNote: "Registro histórico: conta/formato não identificado na planilha original." }),
  T("2026-08-09", "Cantina Espetinho e mousse (dinheiro)", "Cantina", "Dinheiro", "Entrada", 426.00, { eventId: "evt-espetinho-mousse", inferred: true, historicalNote: "Conta inferida a partir da descrição ('dinheiro')." }),
  T("2026-08-09", "Cantina Espetinho e mousse (pix)", "Cantina", "PIX", "Entrada", 241.00, { eventId: "evt-espetinho-mousse", inferred: true, historicalNote: "Conta inferida a partir da descrição ('pix')." }),
];

/* ============================================================
   MOCK DATA — EVENTOS DE CANTINA
   ============================================================ */
const EVENTS_SEED = [
  {
    id: "evt-salgados", name: "Cantina de Salgados", date: "2026-05-03", status: "Concluído",
    plannedCost: null, plannedRevenue: null,
    informedProfit: 175.00,
    products: [{ label: "Salgados (aprox. 50 unidades)", quantityProduced: 50, quantitySold: null }],
    notes: "O histórico original informou R$ 175,00 como lucro deste evento — o mesmo valor do custo. O sistema recalcula o lucro automaticamente a partir de faturamento e custo reais.",
  },
  {
    id: "evt-caldo-canjica", name: "Caldo e Canjica", date: "2026-05-10", status: "Concluído",
    plannedCost: 150.00, plannedRevenue: 474.00,
    donationCost: 150.00,
    products: [
      { label: "Caldo", productId: "prod-caldo", quantityProduced: 15, quantitySold: null },
      { label: "Canjica (aprox. 46 cambucas no total do evento)", quantityProduced: 46, quantitySold: null },
    ],
    notes: "A canjica recebeu aproximadamente R$ 150,00 em insumos doados. O custo financeiro (o que efetivamente saiu do caixa) é menor que o custo econômico total do evento.",
  },
  {
    id: "evt-salgados-mai31", name: "Cantina de Salgados (31/05)", date: "2026-05-31", status: "Concluído",
    plannedCost: null, plannedRevenue: null,
    products: [{ label: "Salgados", quantityProduced: null, quantitySold: null }],
    notes: null,
  },
  {
    id: "evt-vendas-sede", name: "Vendas na Sede", date: "2026-07-10", status: "Concluído",
    plannedCost: 1600.00, plannedRevenue: 2874.40,
    products: [],
    notes: "Evento consolidado com insumos comprados entre 30/06 e 02/07 e vendas registradas em 10/07 e 01/08. Parte do faturamento (cartão) está classificada como 'a receber'.",
  },
  {
    id: "evt-espetinho-mousse", name: "Espetinho e Mousse", date: "2026-08-09", status: "Concluído",
    plannedCost: null, plannedRevenue: null,
    products: [
      { label: "Espetinho", productId: "prod-espetinho", quantityProduced: null, quantitySold: null },
      { label: "Mousse", productId: "prod-mousse", quantityProduced: null, quantitySold: null },
    ],
    notes: "O detalhamento de faturamento por produto não estava disponível no histórico original; os valores de custo por produto seguem o catálogo padrão.",
  },
];

/* ============================================================
   MOCK DATA — A RECEBER / ESTOQUE
   ============================================================ */
const RECEIVABLES_SEED = [
  { id: "rec-vendas-sede-cartao", description: "Vendas sede (cartão)", debtor: "Adquirente de cartão", origin: "Cantina — Vendas na Sede", amount: 1367.00, date: "2026-07-10", dueDate: "2026-07-24", status: "Pendente", notes: "Vinculado ao evento Vendas na Sede." },
  { id: "rec-igreja", description: "Igreja deve", debtor: "Grupo Joias de Cristo (sede)", origin: "Adiantamento do departamento infantil", amount: 376.00, date: "2026-07-10", dueDate: null, status: "Pendente", notes: "Data original não informada no histórico fornecido; utilizada a data de referência mais próxima." },
];

const INVENTORY_SEED = [
  { id: "inv-1", product: "Copos descartáveis 200ml", category: "Cantina", unit: "unidade", quantity: 180, avgCost: 0.18, minStock: 200 },
  { id: "inv-2", product: "Guardanapos", category: "Cantina", unit: "pacote", quantity: 14, avgCost: 4.50, minStock: 5 },
  { id: "inv-3", product: "Carvão", category: "Cantina", unit: "kg", quantity: 3, avgCost: 12.00, minStock: 5 },
  { id: "inv-4", product: "Embalagens para viagem", category: "Cantina", unit: "unidade", quantity: 60, avgCost: 0.90, minStock: 50 },
  { id: "inv-5", product: "Sacos de lixo", category: "Cantina", unit: "pacote", quantity: 8, avgCost: 9.90, minStock: 3 },
  { id: "inv-6", product: "Álcool em gel", category: "Cantina", unit: "frasco", quantity: 2, avgCost: 7.50, minStock: 4 },
  { id: "inv-7", product: "Potes plásticos (mousse/canjica)", category: "Cantina", unit: "unidade", quantity: 95, avgCost: 0.45, minStock: 40 },
  { id: "inv-8", product: "Papel toalha", category: "Cantina", unit: "rolo", quantity: 10, avgCost: 3.20, minStock: 6 },
];

/* ============================================================
   UI PRIMITIVES
   ============================================================ */
function CategoryBadge({ category }) {
  const c = CATEGORY_COLORS[category] || CATEGORY_COLORS["Outros"];
  return (
    <span className="badge" style={{ background: `${c}1A`, color: c }}>
      {category}
    </span>
  );
}

const ACCOUNT_ICON = { "Dinheiro": Banknote, "PIX": QrCode, "Cartão": CreditCard, "A receber": Clock, "Não informado": HelpCircle, "Outro": HelpCircle };
function AccountBadge({ account }) {
  const Icon = ACCOUNT_ICON[account] || HelpCircle;
  const muted = account === "Não informado";
  return (
    <span className="account-badge" style={muted ? { color: COLORS.slate, borderStyle: "dashed" } : {}}>
      <Icon size={13} />
      {account}
    </span>
  );
}

function StatusDot({ tone }) {
  const map = { green: COLORS.emerald, yellow: COLORS.amber, red: COLORS.coral };
  return <span className="status-dot" style={{ background: map[tone] }} />;
}

function SummaryCard({ label, value, icon: Icon, tone = "neutral", sub, accent }) {
  const toneMap = {
    neutral: { bg: COLORS.panel, fg: COLORS.ink, iconBg: COLORS.primarySoft, iconFg: COLORS.primary },
    positive: { bg: COLORS.panel, fg: COLORS.emerald, iconBg: COLORS.emeraldSoft, iconFg: COLORS.emerald },
    negative: { bg: COLORS.panel, fg: COLORS.coral, iconBg: COLORS.coralSoft, iconFg: COLORS.coral },
    gold: { bg: COLORS.panel, fg: COLORS.ink, iconBg: COLORS.goldSoft, iconFg: COLORS.gold },
  };
  const t = toneMap[tone];
  return (
    <div className="card" style={{ padding: "18px 20px" }}>
      <div className="flex items-center justify-between mb-2">
        <span className="eyebrow">{label}</span>
        <div className="icon-chip" style={{ background: t.iconBg, color: t.iconFg }}>
          <Icon size={16} />
        </div>
      </div>
      <div className="num-lg" style={{ color: t.fg }}>{value}</div>
      {sub && <div className="sub-text">{sub}</div>}
      {accent}
    </div>
  );
}

function Modal({ title, onClose, children, wide }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-panel ${wide ? "modal-wide" : ""}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
    </label>
  );
}

/* ============================================================
   SIDEBAR + TOPBAR
   ============================================================ */
const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "caixa", label: "Caixa", icon: Wallet },
  { id: "cantinas", label: "Cantinas", icon: Popcorn },
  { id: "estoque", label: "Estoque", icon: Package },
  { id: "relatorios", label: "Relatórios", icon: BarChart3 },
];

function Sidebar({ page, setPage, mobileOpen, setMobileOpen }) {
  return (
    <>
      {mobileOpen && <div className="sidebar-scrim" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark"><Gem size={18} /></div>
          <div>
            <div className="brand-name">Joias Financeiro</div>
            <div className="brand-sub">Depto. Infantil</div>
          </div>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = page === item.id;
            return (
              <button
                key={item.id}
                className={`nav-item ${active ? "nav-item-active" : ""}`}
                onClick={() => { setPage(item.id); setMobileOpen(false); }}
              >
                <Icon size={17} />
                <span>{item.label}</span>
                {active && <span className="nav-active-dot" />}
              </button>
            );
          })}
        </nav>
        <div className="sidebar-footer">
          <Sparkles size={13} />
          <span>Dados de exemplo — pronto para conectar ao Google Sheets</span>
        </div>
      </aside>
    </>
  );
}

function TopBar({ title, subtitle, onAdd, setMobileOpen }) {
  return (
    <header className="topbar">
      <div className="flex items-center gap-3">
        <button className="icon-btn topbar-menu-btn" onClick={() => setMobileOpen(true)}>
          <ChevronRight size={18} />
        </button>
        <div>
          <h1 className="page-title">{title}</h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </div>
      </div>
      <div className="topbar-actions">
        <button className="icon-btn"><Bell size={17} /></button>
        <div className="user-chip">
          <div className="avatar">EQ</div>
          <div className="user-meta">
            <span className="user-name">Equipe Infantil</span>
            <span className="user-role">Tesouraria</span>
          </div>
        </div>
        {onAdd && (
          <button className="btn-primary" onClick={onAdd}>
            <Plus size={16} /> Nova movimentação
          </button>
        )}
      </div>
    </header>
  );
}

/* ============================================================
   TRANSACTION FORM MODAL
   ============================================================ */
function emptyTxForm() {
  return {
    date: new Date().toISOString().slice(0, 10),
    description: "", category: "Cantina", type: "Entrada", amount: "",
    account: "Dinheiro", eventId: "", responsible: "", notes: "",
  };
}

function TransactionModal({ mode, initial, onClose, onSave, events }) {
  const [form, setForm] = useState(initial ? {
    date: initial.date, description: initial.description, category: initial.category,
    type: initial.type, amount: String(initial.amount), account: initial.account,
    eventId: initial.eventId || "", responsible: initial.responsible || "", notes: initial.notes || "",
  } : emptyTxForm());
  const readOnly = mode === "view";
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <Modal title={mode === "view" ? "Detalhes da movimentação" : mode === "edit" ? "Editar movimentação" : "Nova movimentação"} onClose={onClose} wide>
      {mode === "view" && initial?.historicalNote && (
        <div className="callout callout-amber" style={{ marginBottom: 14 }}>
          <Info size={15} />
          <span>{initial.historicalNote}</span>
        </div>
      )}
      <div className="form-grid">
        <Field label="Data">
          <input type="date" disabled={readOnly} value={form.date} onChange={(e) => set("date", e.target.value)} className="input" />
        </Field>
        <Field label="Tipo">
          <select disabled={readOnly} value={form.type} onChange={(e) => set("type", e.target.value)} className="input">
            <option>Entrada</option>
            <option>Saída</option>
          </select>
        </Field>
        <Field label="Descrição">
          <input disabled={readOnly} value={form.description} onChange={(e) => set("description", e.target.value)} className="input" placeholder="Ex: Cantina (salgados)" />
        </Field>
        <Field label="Valor">
          <input disabled={readOnly} type="number" step="0.01" value={form.amount} onChange={(e) => set("amount", e.target.value)} className="input" placeholder="0,00" />
        </Field>
        <Field label="Categoria">
          <select disabled={readOnly} value={form.category} onChange={(e) => set("category", e.target.value)} className="input">
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Conta / Formato">
          <select disabled={readOnly} value={form.account} onChange={(e) => set("account", e.target.value)} className="input">
            {ACCOUNTS.map((a) => <option key={a}>{a}</option>)}
          </select>
        </Field>
        <Field label="Evento / Cantina (opcional)">
          <select disabled={readOnly} value={form.eventId} onChange={(e) => set("eventId", e.target.value)} className="input">
            <option value="">Nenhum</option>
            {events.map((ev) => <option key={ev.id} value={ev.id}>{ev.name}</option>)}
          </select>
        </Field>
        <Field label="Responsável (opcional)">
          <input disabled={readOnly} value={form.responsible} onChange={(e) => set("responsible", e.target.value)} className="input" placeholder="Nome" />
        </Field>
        <Field label="Observação (opcional)">
          <input disabled={readOnly} value={form.notes} onChange={(e) => set("notes", e.target.value)} className="input" placeholder="Observações" />
        </Field>
      </div>
      {mode !== "view" && (
        <div className="modal-actions">
          <button className="btn-ghost" onClick={onClose}>Cancelar</button>
          <button
            className="btn-primary"
            onClick={() => {
              if (!form.description || !form.amount) return;
              onSave({ ...form, amount: parseFloat(form.amount) || 0 });
            }}
          >
            {mode === "edit" ? "Salvar alterações" : "Adicionar movimentação"}
          </button>
        </div>
      )}
    </Modal>
  );
}

function ConfirmModal({ title, message, onCancel, onConfirm }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="confirm-text">{message}</p>
      <div className="modal-actions">
        <button className="btn-ghost" onClick={onCancel}>Cancelar</button>
        <button className="btn-danger" onClick={onConfirm}>Excluir</button>
      </div>
    </Modal>
  );
}

/* ============================================================
   DASHBOARD PAGE
   ============================================================ */
function DashboardPage({ txs, monthly, categoryTotals, eventSummaries, products, receivables, negativeBalanceMonths, accountTotals, totals }) {
  const [period, setPeriod] = useState("Este ano");
  const last8 = [...txs].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id < a.id ? 1 : -1)).slice(0, 8);

  const bestMargin = [...eventSummaries].sort((a, b) => b.margin - a.margin)[0];
  const worstMargin = [...eventSummaries].sort((a, b) => a.margin - b.margin)[0];

  const worstProduct = [...products].sort((a, b) => a.margin - b.margin)[0];
  const bestProduct = [...products].sort((a, b) => b.margin - a.margin)[0];
  const pendingReceivables = receivables.filter((r) => r.status !== "Recebido").reduce((s, r) => s + r.amount, 0);
  const uncategorized = txs.filter((t) => t.inconsistent).length;

  const alerts = [
    worstProduct.margin < 0 && { tone: "red", text: `O produto ${worstProduct.name} apresentou prejuízo de ${fmtMoney(Math.abs(worstProduct.profit))} (margem de ${fmtPct(worstProduct.margin)}).` },
    pendingReceivables > 0 && { tone: "yellow", text: `Existem ${fmtMoney(pendingReceivables)} em valores a receber pendentes.` },
    negativeBalanceMonths.length > 0 && { tone: "red", text: `O caixa apresentou saldo negativo em ${negativeBalanceMonths.join(", ")}.` },
    bestProduct.margin > 75 && { tone: "green", text: `${bestProduct.name} apresenta uma das maiores margens (${fmtPct(bestProduct.margin)}).` },
    uncategorized > 0 && { tone: "yellow", text: `${uncategorized} movimentações históricas estão sem conta/formato identificado e precisam de revisão.` },
  ].filter(Boolean);

  return (
    <div className="page-content">
      <div className="filter-row">
        <div className="pill-select">
          <span>Período:</span>
          <select value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option>Este mês</option>
            <option>Últimos 30 dias</option>
            <option>Este ano</option>
            <option>Todo o período</option>
            <option>Personalizado</option>
          </select>
        </div>
      </div>

      <div className="grid-cards-5">
        <SummaryCard label="Saldo disponível" value={fmtMoney(totals.balance)} icon={Wallet} tone={totals.balance >= 0 ? "positive" : "negative"} sub="Dinheiro + PIX + Cartão" />
        <SummaryCard label="Total de entradas" value={fmtMoney(totals.entradas)} icon={ArrowUpRight} tone="positive" />
        <SummaryCard label="Total de saídas" value={fmtMoney(totals.saidas)} icon={ArrowDownRight} tone="negative" />
        <SummaryCard label="Resultado" value={fmtMoney(totals.entradas - totals.saidas)} icon={TrendingUp} tone={(totals.entradas - totals.saidas) >= 0 ? "positive" : "negative"} />
        <SummaryCard label="Total a receber" value={fmtMoney(accountTotals["A receber"] || 0)} icon={Clock} tone="gold" />
      </div>

      <div className="grid-2col">
        <div className="card chart-card">
          <div className="card-header">
            <div>
              <h3>Fluxo financeiro</h3>
              <p className="card-header-sub">Entradas, saídas e resultado por mês</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={monthly} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
              <XAxis dataKey="label" tick={{ fontSize: 12, fill: COLORS.slate }} axisLine={{ stroke: COLORS.border }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: COLORS.slate }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip formatter={(v) => fmtMoney(v)} contentStyle={{ borderRadius: 10, border: `1px solid ${COLORS.border}`, fontSize: 13 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="entradas" name="Entradas" fill={COLORS.emerald} radius={[4, 4, 0, 0]} barSize={16} />
              <Bar dataKey="saidas" name="Saídas" fill={COLORS.coral} radius={[4, 4, 0, 0]} barSize={16} />
              <Line dataKey="resultado" name="Resultado" stroke={COLORS.primary} strokeWidth={2.5} dot={{ r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="card chart-card">
          <div className="card-header">
            <div>
              <h3>Distribuição das despesas</h3>
              <p className="card-header-sub">Por categoria</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={categoryTotals} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                {categoryTotals.map((c) => <Cell key={c.name} fill={CATEGORY_COLORS[c.name] || COLORS.slate} />)}
              </Pie>
              <Tooltip formatter={(v) => fmtMoney(v)} />
            </PieChart>
          </ResponsiveContainer>
          <div className="legend-list">
            {categoryTotals.map((c) => (
              <div key={c.name} className="legend-row">
                <span className="legend-dot" style={{ background: CATEGORY_COLORS[c.name] || COLORS.slate }} />
                <span className="legend-name">{c.name}</span>
                <span className="legend-val">{fmtMoney(c.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h3>Performance das cantinas</h3>
            <p className="card-header-sub">Faturamento, custo, lucro e margem por evento</p>
          </div>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Evento</th><th>Faturamento</th><th>Custos</th><th>Lucro</th><th>Margem</th><th></th></tr>
            </thead>
            <tbody>
              {eventSummaries.map((ev) => (
                <tr key={ev.id}>
                  <td className="cell-strong">{ev.name}</td>
                  <td>{fmtMoney(ev.revenue)}</td>
                  <td>{fmtMoney(ev.cost)}</td>
                  <td style={{ color: ev.profit >= 0 ? COLORS.emerald : COLORS.coral }}>{fmtMoney(ev.profit)}</td>
                  <td style={{ color: ev.margin >= 0 ? COLORS.emerald : COLORS.coral }}>{fmtPct(ev.margin)}</td>
                  <td>
                    {ev.id === bestMargin?.id && <span className="tag tag-green">🟢 melhor margem</span>}
                    {ev.id === worstMargin?.id && ev.id !== bestMargin?.id && <span className="tag tag-red">🔴 menor margem</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid-2col">
        <div className="card">
          <div className="card-header"><h3>Alertas</h3></div>
          <div className="alert-list">
            {alerts.map((a, i) => (
              <div key={i} className={`alert-item alert-${a.tone}`}>
                {a.tone === "red" && <AlertTriangle size={16} />}
                {a.tone === "yellow" && <AlertTriangle size={16} />}
                {a.tone === "green" && <CheckCircle2 size={16} />}
                <span>{a.text}</span>
              </div>
            ))}
            {alerts.length === 0 && <div className="empty-state-inline">Nenhum alerta no momento.</div>}
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>Últimas movimentações</h3></div>
          <div className="mini-tx-list">
            {last8.map((t) => (
              <div key={t.id} className="mini-tx-row">
                <div className="mini-tx-icon" style={{ background: t.type === "Entrada" ? COLORS.emeraldSoft : COLORS.coralSoft, color: t.type === "Entrada" ? COLORS.emerald : COLORS.coral }}>
                  {t.type === "Entrada" ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                </div>
                <div className="mini-tx-info">
                  <span className="mini-tx-desc">{t.description}</span>
                  <span className="mini-tx-date">{fmtDate(t.date)} · {t.category}</span>
                </div>
                <span className="mini-tx-amount" style={{ color: t.type === "Entrada" ? COLORS.emerald : COLORS.coral }}>
                  {t.type === "Entrada" ? "+" : "-"}{fmtMoney(t.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   CAIXA PAGE
   ============================================================ */
function CaixaPage({ txs, setTxs, events, totals, accountTotals }) {
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("Todas");
  const [typeFilter, setTypeFilter] = useState("Todos");
  const [accFilter, setAccFilter] = useState("Todas");
  const [sortKey, setSortKey] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null); // {mode, tx}
  const [deleteId, setDeleteId] = useState(null);
  const PAGE_SIZE = 10;

  const filtered = useMemo(() => {
    let list = txs.filter((t) => {
      if (search && !t.description.toLowerCase().includes(search.toLowerCase())) return false;
      if (catFilter !== "Todas" && t.category !== catFilter) return false;
      if (typeFilter !== "Todos" && t.type !== typeFilter) return false;
      if (accFilter !== "Todas" && t.account !== accFilter) return false;
      return true;
    });
    list.sort((a, b) => {
      let r = 0;
      if (sortKey === "date") r = a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
      if (sortKey === "amount") r = a.amount - b.amount;
      if (sortKey === "balance") r = a.balance - b.balance;
      return sortDir === "asc" ? r : -r;
    });
    return list;
  }, [txs, search, catFilter, typeFilter, accFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
  };

  const handleSave = (form) => {
    if (modal.mode === "edit") {
      setTxs((prev) => prev.map((t) => (t.id === modal.tx.id ? { ...t, ...form, eventId: form.eventId || undefined } : t)));
    } else {
      const id = `tx-manual-${Date.now()}`;
      setTxs((prev) => [...prev, { id, ...form, eventId: form.eventId || undefined }]);
    }
    setModal(null);
  };

  return (
    <div className="page-content">
      <div className="grid-cards-7">
        <SummaryCard label="Saldo atual" value={fmtMoney(totals.balance)} icon={Wallet} tone={totals.balance >= 0 ? "positive" : "negative"} />
        <SummaryCard label="Entradas" value={fmtMoney(totals.entradas)} icon={ArrowUpRight} tone="positive" />
        <SummaryCard label="Saídas" value={fmtMoney(totals.saidas)} icon={ArrowDownRight} tone="negative" />
        <SummaryCard label="Resultado" value={fmtMoney(totals.entradas - totals.saidas)} icon={TrendingUp} tone={(totals.entradas - totals.saidas) >= 0 ? "positive" : "negative"} />
        <SummaryCard label="Dinheiro" value={fmtMoney(accountTotals["Dinheiro"] || 0)} icon={Banknote} tone="neutral" />
        <SummaryCard label="PIX" value={fmtMoney(accountTotals["PIX"] || 0)} icon={QrCode} tone="neutral" />
        <SummaryCard label="A receber" value={fmtMoney(accountTotals["A receber"] || 0)} icon={Clock} tone="gold" />
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h3>Movimentações</h3>
            <p className="card-header-sub">{filtered.length} registros encontrados</p>
          </div>
          <button className="btn-primary" onClick={() => setModal({ mode: "new" })}><Plus size={16} /> Nova movimentação</button>
        </div>

        <div className="toolbar">
          <div className="search-box">
            <Search size={15} />
            <input placeholder="Buscar por descrição..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <select className="input input-sm" value={catFilter} onChange={(e) => { setCatFilter(e.target.value); setPage(1); }}>
            <option>Todas</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select className="input input-sm" value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}>
            <option>Todos</option><option>Entrada</option><option>Saída</option>
          </select>
          <select className="input input-sm" value={accFilter} onChange={(e) => { setAccFilter(e.target.value); setPage(1); }}>
            <option>Todas</option>
            {["Dinheiro", "PIX", "Cartão", "A receber", "Não informado"].map((a) => <option key={a}>{a}</option>)}
          </select>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th className="sortable" onClick={() => toggleSort("date")}>Data <ArrowDownUp size={12} /></th>
                <th>Descrição</th>
                <th>Categoria</th>
                <th>Formato/Conta</th>
                <th>Tipo</th>
                <th className="sortable" onClick={() => toggleSort("amount")}>Valor <ArrowDownUp size={12} /></th>
                <th className="sortable" onClick={() => toggleSort("balance")}>Saldo <ArrowDownUp size={12} /></th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 && (
                <tr><td colSpan={8}><div className="empty-state-inline">Nenhuma movimentação encontrada com os filtros atuais.</div></td></tr>
              )}
              {pageItems.map((t) => (
                <tr key={t.id}>
                  <td>{fmtDate(t.date)}</td>
                  <td className="cell-strong">
                    {t.description}
                    {t.inconsistent && <span className="mini-flag" title="Registro histórico"> · histórico</span>}
                  </td>
                  <td><CategoryBadge category={t.category} /></td>
                  <td><AccountBadge account={t.account} /></td>
                  <td>
                    <span className={`type-pill ${t.type === "Entrada" ? "type-in" : "type-out"}`}>
                      {t.type === "Entrada" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{t.type}
                    </span>
                  </td>
                  <td style={{ color: t.type === "Entrada" ? COLORS.emerald : COLORS.coral, fontVariantNumeric: "tabular-nums" }}>
                    {t.type === "Entrada" ? "+" : "-"}{fmtMoney(t.amount)}
                  </td>
                  <td style={{ fontVariantNumeric: "tabular-nums", color: t.balance < 0 ? COLORS.coral : COLORS.ink }}>{fmtMoney(t.balance)}</td>
                  <td>
                    <div className="row-actions">
                      <button className="icon-btn-sm" onClick={() => setModal({ mode: "view", tx: t })}><Eye size={14} /></button>
                      <button className="icon-btn-sm" onClick={() => setModal({ mode: "edit", tx: t })}><Pencil size={14} /></button>
                      <button className="icon-btn-sm icon-btn-danger" onClick={() => setDeleteId(t.id)}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <span className="pagination-info">Página {page} de {totalPages}</span>
          <div className="pagination-btns">
            <button className="icon-btn-sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}><ChevronLeft size={15} /></button>
            <button className="icon-btn-sm" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}><ChevronRight size={15} /></button>
          </div>
        </div>
      </div>

      {modal && (
        <TransactionModal
          mode={modal.mode}
          initial={modal.tx}
          events={events}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
      {deleteId && (
        <ConfirmModal
          title="Excluir movimentação"
          message="Tem certeza que deseja excluir esta movimentação? Essa ação não pode ser desfeita e o saldo será recalculado."
          onCancel={() => setDeleteId(null)}
          onConfirm={() => { setTxs((prev) => prev.filter((t) => t.id !== deleteId)); setDeleteId(null); }}
        />
      )}
    </div>
  );
}

/* ============================================================
   CANTINAS PAGE
   ============================================================ */
function ProductCard({ p }) {
  const c = calcProduct(p);
  const marginTone = c.margin < 0 ? "red" : c.margin > 70 ? "green" : "yellow";
  return (
    <div className="card product-card">
      <div className="flex items-center justify-between">
        <h4>{p.name}</h4>
        <StatusDot tone={marginTone} />
      </div>
      <div className="product-metrics">
        <div><span className="pm-label">Custo</span><span className="pm-value">{fmtMoney(p.cost)}</span></div>
        <div><span className="pm-label">Rendimento</span><span className="pm-value">{p.yieldQty} {p.unit}</span></div>
        <div><span className="pm-label">Preço</span><span className="pm-value">{fmtMoney(p.salePrice)}</span></div>
        <div><span className="pm-label">Faturamento pot.</span><span className="pm-value">{fmtMoney(c.revenue)}</span></div>
      </div>
      <div className="product-result" style={{ background: c.profit >= 0 ? COLORS.emeraldSoft : COLORS.coralSoft }}>
        <div>
          <span className="pm-label">Lucro</span>
          <span className="pm-value" style={{ color: c.profit >= 0 ? COLORS.emerald : COLORS.coral }}>{fmtMoney(c.profit)}</span>
        </div>
        <div>
          <span className="pm-label">Margem</span>
          <span className="pm-value" style={{ color: c.profit >= 0 ? COLORS.emerald : COLORS.coral }}>{fmtPct(c.margin)}</span>
        </div>
        <div>
          <span className="pm-label">Ponto de equilíbrio</span>
          <span className="pm-value">{Math.ceil(c.breakeven)} un.</span>
        </div>
      </div>
    </div>
  );
}

function EventDetail({ event, txs, onBack }) {
  const linked = txs.filter((t) => t.eventId === event.id);
  const revenue = linked.filter((t) => t.type === "Entrada").reduce((s, t) => s + t.amount, 0);
  const cost = linked.filter((t) => t.type === "Saída").reduce((s, t) => s + t.amount, 0);
  const profit = revenue - cost;
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0;

  const costBreakdown = Object.values(
    linked.filter((t) => t.type === "Saída").reduce((acc, t) => {
      acc[t.description] = acc[t.description] || { name: t.description, value: 0 };
      acc[t.description].value += t.amount;
      return acc;
    }, {})
  );
  const palette = ["#3B3486", "#C89B3C", "#237A57", "#C64A3D", "#4FA0C4", "#D46FA0", "#B0559C", "#8B7FD1"];

  const plannedProfit = event.plannedRevenue != null && event.plannedCost != null ? event.plannedRevenue - event.plannedCost : null;

  return (
    <div className="page-content">
      <button className="back-link" onClick={onBack}><ArrowLeft size={15} /> Voltar para cantinas</button>
      <div className="event-detail-header">
        <div className="event-detail-icon"><Popcorn size={22} /></div>
        <div>
          <h2>{event.name}</h2>
          <p className="card-header-sub">{fmtDate(event.date)} · {event.status}</p>
        </div>
      </div>

      {(event.informedProfit != null || event.plannedRevenue != null) && (
        <div className="callout callout-amber">
          <Info size={15} />
          <span>
            {event.informedProfit != null && `Lucro informado no histórico: ${fmtMoney(event.informedProfit)}. `}
            Lucro calculado automaticamente pelo sistema: <strong>{fmtMoney(profit)}</strong>.
          </span>
        </div>
      )}

      <div className="grid-cards-4">
        <SummaryCard label="Faturamento" value={fmtMoney(revenue)} icon={ArrowUpRight} tone="positive" />
        <SummaryCard label="Custos" value={fmtMoney(cost)} icon={ArrowDownRight} tone="negative" />
        <SummaryCard label="Lucro" value={fmtMoney(profit)} icon={TrendingUp} tone={profit >= 0 ? "positive" : "negative"} />
        <SummaryCard label="Margem" value={fmtPct(margin)} icon={BarChart3} tone={margin >= 0 ? "positive" : "negative"} />
      </div>

      {event.plannedRevenue != null && (
        <div className="card">
          <div className="card-header"><h3>Planejado × Realizado</h3></div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th></th><th>Planejado</th><th>Realizado</th><th>Variação</th></tr></thead>
              <tbody>
                <tr>
                  <td className="cell-strong">Custo</td><td>{fmtMoney(event.plannedCost)}</td><td>{fmtMoney(cost)}</td>
                  <td style={{ color: cost <= event.plannedCost ? COLORS.emerald : COLORS.coral }}>{fmtMoney(cost - event.plannedCost)}</td>
                </tr>
                <tr>
                  <td className="cell-strong">Faturamento</td><td>{fmtMoney(event.plannedRevenue)}</td><td>{fmtMoney(revenue)}</td>
                  <td style={{ color: revenue >= event.plannedRevenue ? COLORS.emerald : COLORS.coral }}>{fmtMoney(revenue - event.plannedRevenue)}</td>
                </tr>
                <tr>
                  <td className="cell-strong">Lucro</td><td>{fmtMoney(plannedProfit)}</td><td>{fmtMoney(profit)}</td>
                  <td style={{ color: profit >= plannedProfit ? COLORS.emerald : COLORS.coral }}>{fmtMoney(profit - plannedProfit)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="grid-2col">
        <div className="card">
          <div className="card-header"><h3>Produtos do evento</h3></div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Produto</th><th>Qtd. produzida</th><th>Qtd. vendida</th></tr></thead>
              <tbody>
                {event.products.length === 0 && <tr><td colSpan={3}><div className="empty-state-inline">Sem produtos detalhados para este evento.</div></td></tr>}
                {event.products.map((p, i) => (
                  <tr key={i}>
                    <td className="cell-strong">{p.label}</td>
                    <td>{p.quantityProduced ?? "—"}</td>
                    <td>{p.quantitySold ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {event.donationCost != null && (
            <div className="callout callout-blue" style={{ margin: "0 20px 18px" }}>
              <Info size={15} />
              <span>Custos por doação: {fmtMoney(event.donationCost)} (custo econômico não descontado do caixa).</span>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header"><h3>Composição dos custos</h3></div>
          {costBreakdown.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={costBreakdown} dataKey="value" nameKey="name" innerRadius={50} outerRadius={82} paddingAngle={2}>
                  {costBreakdown.map((c, i) => <Cell key={c.name} fill={palette[i % palette.length]} />)}
                </Pie>
                <Tooltip formatter={(v) => fmtMoney(v)} />
              </PieChart>
            </ResponsiveContainer>
          ) : <div className="empty-state-inline">Sem custos vinculados a este evento.</div>}
        </div>
      </div>

      {event.notes && (
        <div className="callout callout-blue">
          <Info size={15} />
          <span>{event.notes}</span>
        </div>
      )}

      <div className="card">
        <div className="card-header"><h3>Movimentações vinculadas</h3></div>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Data</th><th>Descrição</th><th>Conta</th><th>Tipo</th><th>Valor</th></tr></thead>
            <tbody>
              {linked.map((t) => (
                <tr key={t.id}>
                  <td>{fmtDate(t.date)}</td>
                  <td className="cell-strong">{t.description}</td>
                  <td><AccountBadge account={t.account} /></td>
                  <td><span className={`type-pill ${t.type === "Entrada" ? "type-in" : "type-out"}`}>{t.type}</span></td>
                  <td style={{ color: t.type === "Entrada" ? COLORS.emerald : COLORS.coral }}>{t.type === "Entrada" ? "+" : "-"}{fmtMoney(t.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function CantinasPage({ events, txs, products, eventSummaries }) {
  const [tab, setTab] = useState("eventos");
  const [selected, setSelected] = useState(null);

  if (selected) {
    const ev = events.find((e) => e.id === selected);
    return <EventDetail event={ev} txs={txs} onBack={() => setSelected(null)} />;
  }

  return (
    <div className="page-content">
      <div className="tab-row">
        <button className={`tab-btn ${tab === "eventos" ? "tab-btn-active" : ""}`} onClick={() => setTab("eventos")}>Eventos</button>
        <button className={`tab-btn ${tab === "produtos" ? "tab-btn-active" : ""}`} onClick={() => setTab("produtos")}>Produtos</button>
      </div>

      {tab === "eventos" && (
        <div className="event-grid">
          {eventSummaries.map((ev) => {
            const marginTone = ev.margin < 0 ? "red" : ev.margin > 40 ? "green" : "yellow";
            return (
              <button key={ev.id} className="card event-card" onClick={() => setSelected(ev.id)}>
                <div className="event-card-top">
                  <div className="event-card-icon"><Popcorn size={18} /></div>
                  <StatusDot tone={marginTone} />
                </div>
                <h4>{ev.name}</h4>
                <p className="card-header-sub">{fmtDate(ev.date)}</p>
                <div className="event-card-metrics">
                  <div><span className="pm-label">Faturamento</span><span className="pm-value">{fmtMoney(ev.revenue)}</span></div>
                  <div><span className="pm-label">Lucro</span><span className="pm-value" style={{ color: ev.profit >= 0 ? COLORS.emerald : COLORS.coral }}>{fmtMoney(ev.profit)}</span></div>
                  <div><span className="pm-label">Margem</span><span className="pm-value" style={{ color: ev.margin >= 0 ? COLORS.emerald : COLORS.coral }}>{fmtPct(ev.margin)}</span></div>
                </div>
                <span className="event-card-cta">Ver detalhes <ChevronRight size={14} /></span>
              </button>
            );
          })}
        </div>
      )}

      {tab === "produtos" && (
        <div className="product-grid">
          {products.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      )}
    </div>
  );
}

/* ============================================================
   ESTOQUE PAGE
   ============================================================ */
function StockModal({ direction, items, onClose, onSave }) {
  const [productId, setProductId] = useState(items[0]?.id || "");
  const [qty, setQty] = useState("");
  return (
    <Modal title={direction === "in" ? "Entrada de estoque" : "Saída de estoque"} onClose={onClose}>
      <div className="form-grid form-grid-1">
        <Field label="Produto">
          <select className="input" value={productId} onChange={(e) => setProductId(e.target.value)}>
            {items.map((i) => <option key={i.id} value={i.id}>{i.product}</option>)}
          </select>
        </Field>
        <Field label="Quantidade">
          <input className="input" type="number" value={qty} onChange={(e) => setQty(e.target.value)} placeholder="0" />
        </Field>
      </div>
      <div className="modal-actions">
        <button className="btn-ghost" onClick={onClose}>Cancelar</button>
        <button className="btn-primary" onClick={() => { if (qty) onSave(productId, parseFloat(qty)); }}>
          {direction === "in" ? "Registrar entrada" : "Registrar saída"}
        </button>
      </div>
    </Modal>
  );
}

function EstoquePage({ inventory, setInventory }) {
  const [modal, setModal] = useState(null);

  const statusOf = (item) => {
    if (item.quantity <= item.minStock * 0.5) return "red";
    if (item.quantity <= item.minStock) return "yellow";
    return "green";
  };
  const statusLabel = { green: "Normal", yellow: "Estoque baixo", red: "Estoque crítico" };

  const applyMovement = (productId, qty) => {
    setInventory((prev) => prev.map((i) => i.id === productId ? { ...i, quantity: modal.direction === "in" ? i.quantity + qty : Math.max(0, i.quantity - qty) } : i));
    setModal(null);
  };

  return (
    <div className="page-content">
      <div className="card">
        <div className="card-header">
          <div>
            <h3>Itens em estoque</h3>
            <p className="card-header-sub">{inventory.length} itens cadastrados</p>
          </div>
          <div className="flex gap-2">
            <button className="btn-ghost" onClick={() => setModal({ direction: "in" })}><Plus size={15} /> Entrada de estoque</button>
            <button className="btn-ghost" onClick={() => setModal({ direction: "out" })}><Plus size={15} /> Saída de estoque</button>
          </div>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Produto</th><th>Categoria</th><th>Unidade</th><th>Quantidade</th><th>Custo médio</th><th>Valor total</th><th>Estoque mínimo</th><th>Status</th></tr>
            </thead>
            <tbody>
              {inventory.map((i) => {
                const s = statusOf(i);
                return (
                  <tr key={i.id}>
                    <td className="cell-strong">{i.product}</td>
                    <td><CategoryBadge category={i.category} /></td>
                    <td>{i.unit}</td>
                    <td>{i.quantity}</td>
                    <td>{fmtMoney(i.avgCost)}</td>
                    <td>{fmtMoney(i.avgCost * i.quantity)}</td>
                    <td>{i.minStock}</td>
                    <td><span className={`tag tag-${s}`}><StatusDot tone={s} /> {statusLabel[s]}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {modal && <StockModal direction={modal.direction} items={inventory} onClose={() => setModal(null)} onSave={applyMovement} />}
    </div>
  );
}

/* ============================================================
   RELATÓRIOS PAGE
   ============================================================ */
const REPORTS = [
  { id: "fluxo", label: "Fluxo de caixa" },
  { id: "receitas", label: "Receitas por categoria" },
  { id: "despesas", label: "Despesas por categoria" },
  { id: "resultado", label: "Resultado mensal" },
  { id: "cantinas", label: "Performance das cantinas" },
  { id: "margem", label: "Margem por produto" },
  { id: "eventos", label: "Custos por evento" },
  { id: "receber", label: "Valores a receber" },
  { id: "estoque", label: "Estoque" },
];

function RelatoriosPage({ monthly, txs, eventSummaries, products, receivables, inventory }) {
  const [active, setActive] = useState("fluxo");

  const revenueByCat = useMemo(() => Object.values(
    txs.filter((t) => t.type === "Entrada").reduce((acc, t) => {
      acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
      acc[t.category].value += t.amount;
      return acc;
    }, {})
  ).sort((a, b) => b.value - a.value), [txs]);

  const expenseByCat = useMemo(() => Object.values(
    txs.filter((t) => t.type === "Saída").reduce((acc, t) => {
      acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
      acc[t.category].value += t.amount;
      return acc;
    }, {})
  ).sort((a, b) => b.value - a.value), [txs]);

  return (
    <div className="page-content">
      <div className="report-layout">
        <div className="report-nav">
          {REPORTS.map((r) => (
            <button key={r.id} className={`report-nav-item ${active === r.id ? "report-nav-active" : ""}`} onClick={() => setActive(r.id)}>
              {r.label}
            </button>
          ))}
        </div>

        <div className="card report-content">
          {active === "fluxo" && (
            <>
              <div className="card-header"><h3>Fluxo de caixa</h3><p className="card-header-sub">Entradas, saídas e resultado por mês</p></div>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={monthly}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${v / 1000}k`} />
                  <Tooltip formatter={(v) => fmtMoney(v)} />
                  <Legend />
                  <Bar dataKey="entradas" name="Entradas" fill={COLORS.emerald} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="saidas" name="Saídas" fill={COLORS.coral} radius={[4, 4, 0, 0]} />
                  <Line dataKey="resultado" name="Resultado" stroke={COLORS.primary} strokeWidth={2.5} />
                </ComposedChart>
              </ResponsiveContainer>
            </>
          )}

          {active === "receitas" && (
            <ReportTable title="Receitas por categoria" rows={revenueByCat} />
          )}
          {active === "despesas" && (
            <ReportTable title="Despesas por categoria" rows={expenseByCat} />
          )}

          {active === "resultado" && (
            <>
              <div className="card-header"><h3>Resultado mensal</h3></div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Mês</th><th>Entradas</th><th>Saídas</th><th>Resultado</th></tr></thead>
                  <tbody>
                    {monthly.map((m) => (
                      <tr key={m.label}>
                        <td className="cell-strong">{m.label}</td><td>{fmtMoney(m.entradas)}</td><td>{fmtMoney(m.saidas)}</td>
                        <td style={{ color: m.resultado >= 0 ? COLORS.emerald : COLORS.coral }}>{fmtMoney(m.resultado)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {active === "cantinas" && (
            <>
              <div className="card-header"><h3>Performance das cantinas</h3></div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Evento</th><th>Data</th><th>Faturamento</th><th>Custos</th><th>Lucro</th><th>Margem</th></tr></thead>
                  <tbody>
                    {eventSummaries.map((ev) => (
                      <tr key={ev.id}>
                        <td className="cell-strong">{ev.name}</td><td>{fmtDate(ev.date)}</td><td>{fmtMoney(ev.revenue)}</td><td>{fmtMoney(ev.cost)}</td>
                        <td style={{ color: ev.profit >= 0 ? COLORS.emerald : COLORS.coral }}>{fmtMoney(ev.profit)}</td>
                        <td style={{ color: ev.margin >= 0 ? COLORS.emerald : COLORS.coral }}>{fmtPct(ev.margin)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {active === "margem" && (
            <>
              <div className="card-header"><h3>Margem por produto</h3></div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={products.map(calcProduct).sort((a, b) => b.margin - a.margin)} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
                  <XAxis type="number" tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v) => fmtPct(v)} />
                  <Bar dataKey="margin" radius={[0, 4, 4, 0]}>
                    {products.map((p) => {
                      const c = calcProduct(p);
                      return <Cell key={p.id} fill={c.margin < 0 ? COLORS.coral : COLORS.emerald} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </>
          )}

          {active === "eventos" && (
            <>
              <div className="card-header"><h3>Custos por evento</h3></div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Evento</th><th>Nº de lançamentos</th><th>Custo total</th></tr></thead>
                  <tbody>
                    {eventSummaries.map((ev) => (
                      <tr key={ev.id}>
                        <td className="cell-strong">{ev.name}</td>
                        <td>{txs.filter((t) => t.eventId === ev.id && t.type === "Saída").length}</td>
                        <td>{fmtMoney(ev.cost)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {active === "receber" && (
            <>
              <div className="card-header"><h3>Valores a receber</h3></div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Descrição</th><th>Devedor</th><th>Origem</th><th>Valor</th><th>Data</th><th>Status</th></tr></thead>
                  <tbody>
                    {receivables.map((r) => (
                      <tr key={r.id}>
                        <td className="cell-strong">{r.description}</td><td>{r.debtor}</td><td>{r.origin}</td>
                        <td>{fmtMoney(r.amount)}</td><td>{fmtDate(r.date)}</td>
                        <td><span className={`tag tag-${r.status === "Recebido" ? "green" : r.status === "Atrasado" ? "red" : "yellow"}`}>{r.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {active === "estoque" && (
            <>
              <div className="card-header"><h3>Estoque</h3></div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Produto</th><th>Quantidade</th><th>Valor total</th></tr></thead>
                  <tbody>
                    {inventory.map((i) => (
                      <tr key={i.id}><td className="cell-strong">{i.product}</td><td>{i.quantity} {i.unit}</td><td>{fmtMoney(i.avgCost * i.quantity)}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ReportTable({ title, rows }) {
  return (
    <>
      <div className="card-header"><h3>{title}</h3></div>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Categoria</th><th>Valor</th></tr></thead>
          <tbody>
            {rows.map((r) => <tr key={r.name}><td className="cell-strong">{r.name}</td><td>{fmtMoney(r.value)}</td></tr>)}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ============================================================
   A RECEBER PAGE (embutida no Caixa por simplicidade do MVP)
   ============================================================ */

/* ============================================================
   ROOT APP
   ============================================================ */
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [txsRaw, setTxsRaw] = useState(TRANSACTIONS_SEED);
  const [inventory, setInventory] = useState(INVENTORY_SEED);
  const [receivables] = useState(RECEIVABLES_SEED);
  const products = PRODUCTS_RAW.map(calcProduct);

  // saldo calculado — nunca digitado manualmente
  const txs = useMemo(() => {
    const sorted = [...txsRaw].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : 1));
    let bal = 0;
    const withBalance = sorted.map((t) => {
      bal += t.type === "Entrada" ? t.amount : -t.amount;
      return { ...t, balance: bal };
    });
    const byId = Object.fromEntries(withBalance.map((t) => [t.id, t]));
    return txsRaw.map((t) => byId[t.id]);
  }, [txsRaw]);

  const totals = useMemo(() => {
    const entradas = txs.filter((t) => t.type === "Entrada").reduce((s, t) => s + t.amount, 0);
    const saidas = txs.filter((t) => t.type === "Saída").reduce((s, t) => s + t.amount, 0);
    return { entradas, saidas, balance: entradas - saidas };
  }, [txs]);

  const accountTotals = useMemo(() => {
    const acc = {};
    txs.forEach((t) => {
      acc[t.account] = acc[t.account] || 0;
      acc[t.account] += t.type === "Entrada" ? t.amount : -t.amount;
    });
    return acc;
  }, [txs]);

  const monthly = useMemo(() => {
    const map = {};
    txs.forEach((t) => {
      const ym = t.date.slice(0, 7); // YYYY-MM, sorts chronologically as a string
      if (!map[ym]) map[ym] = { sortKey: ym, label: monthLabel(t.date), entradas: 0, saidas: 0 };
      if (t.type === "Entrada") map[ym].entradas += t.amount; else map[ym].saidas += t.amount;
    });
    return Object.values(map)
      .sort((a, b) => (a.sortKey < b.sortKey ? -1 : 1))
      .map((m) => ({ ...m, resultado: m.entradas - m.saidas }));
  }, [txs]);

  const categoryTotals = useMemo(() => Object.values(
    txs.filter((t) => t.type === "Saída" && ["Cantina", "Lanche", "Decoração", "Projeto", "Presente", "Culto Especial Pais"].includes(t.category))
      .reduce((acc, t) => {
        acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
        acc[t.category].value += t.amount;
        return acc;
      }, {})
  ).sort((a, b) => b.value - a.value), [txs]);

  const eventSummaries = useMemo(() => EVENTS_SEED.map((ev) => {
    const linked = txs.filter((t) => t.eventId === ev.id);
    const revenue = linked.filter((t) => t.type === "Entrada").reduce((s, t) => s + t.amount, 0);
    const cost = linked.filter((t) => t.type === "Saída").reduce((s, t) => s + t.amount, 0);
    const profit = revenue - cost;
    const margin = revenue > 0 ? (profit / revenue) * 100 : 0;
    return { ...ev, revenue, cost, profit, margin };
  }), [txs]);

  const negativeBalanceMonths = useMemo(() => {
    const months = new Set();
    txs.forEach((t) => { if (t.balance < 0) months.add(monthLabel(t.date)); });
    return Array.from(months);
  }, [txs]);

  const titles = {
    dashboard: ["Visão geral", "Acompanhe a saúde financeira do Grupo Joias de Cristo."],
    caixa: ["Caixa", "Controle todas as movimentações financeiras do departamento."],
    cantinas: ["Cantinas", "Eventos e produtos das cantinas do departamento infantil."],
    estoque: ["Estoque", "Acompanhe os insumos e produtos disponíveis."],
    relatorios: ["Relatórios", "Explore os dados financeiros em diferentes formatos."],
  };

  const [t, s] = titles[page];

  return (
    <div className="app-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500&display=swap');

        * { box-sizing: border-box; }
        .app-shell { font-family: 'Inter', -apple-system, sans-serif; background: ${COLORS.canvas}; color: ${COLORS.ink}; min-height: 100vh; display: flex; }
        .app-shell h1, .app-shell h2, .app-shell h3, .app-shell h4 { font-family: 'Fraunces', Georgia, serif; margin: 0; color: ${COLORS.ink}; }

        /* Sidebar */
        .sidebar { width: 232px; background: ${COLORS.ink}; color: #fff; display: flex; flex-direction: column; padding: 20px 14px; flex-shrink: 0; position: sticky; top: 0; height: 100vh; z-index: 40; }
        .sidebar-brand { display: flex; align-items: center; gap: 10px; padding: 6px 10px 22px; }
        .brand-mark { width: 34px; height: 34px; border-radius: 9px; background: linear-gradient(135deg, ${COLORS.gold}, #a97e2c); display: flex; align-items: center; justify-content: center; color: #211a05; flex-shrink: 0; }
        .brand-name { font-family: 'Fraunces', serif; font-weight: 600; font-size: 15px; line-height: 1.2; color: #fff; }
        .brand-sub { font-size: 11px; color: #a6a2c2; }
        .sidebar-nav { display: flex; flex-direction: column; gap: 2px; flex: 1; }
        .nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 9px; background: transparent; border: none; color: #c7c4de; font-size: 13.5px; font-weight: 500; cursor: pointer; text-align: left; position: relative; transition: background .15s, color .15s; }
        .nav-item:hover { background: rgba(255,255,255,0.06); color: #fff; }
        .nav-item-active { background: rgba(255,255,255,0.1); color: #fff; }
        .nav-active-dot { position: absolute; right: 10px; width: 5px; height: 5px; border-radius: 50%; background: ${COLORS.gold}; }
        .sidebar-footer { display: flex; align-items: flex-start; gap: 6px; padding: 12px 10px; font-size: 10.5px; color: #8e8bab; border-top: 1px solid rgba(255,255,255,0.08); line-height: 1.4; }
        .sidebar-scrim { display: none; }

        /* Topbar */
        .main-area { flex: 1; min-width: 0; display: flex; flex-direction: column; }
        .topbar { display: flex; align-items: center; justify-content: space-between; padding: 18px 28px; background: ${COLORS.panel}; border-bottom: 1px solid ${COLORS.border}; position: sticky; top: 0; z-index: 20; }
        .page-title { font-size: 22px; font-weight: 600; }
        .page-subtitle { margin: 3px 0 0; font-size: 13px; color: ${COLORS.slate}; }
        .topbar-actions { display: flex; align-items: center; gap: 12px; }
        .topbar-menu-btn { display: none; }
        .icon-btn { width: 34px; height: 34px; border-radius: 9px; border: 1px solid ${COLORS.border}; background: ${COLORS.panel}; display: flex; align-items: center; justify-content: center; cursor: pointer; color: ${COLORS.inkSoft}; }
        .icon-btn:hover { background: ${COLORS.canvas}; }
        .user-chip { display: flex; align-items: center; gap: 8px; padding: 4px 10px 4px 4px; border-radius: 20px; border: 1px solid ${COLORS.border}; }
        .avatar { width: 28px; height: 28px; border-radius: 50%; background: ${COLORS.primary}; color: #fff; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
        .user-meta { display: flex; flex-direction: column; line-height: 1.2; }
        .user-name { font-size: 12.5px; font-weight: 600; }
        .user-role { font-size: 10.5px; color: ${COLORS.slate}; }
        .btn-primary { display: inline-flex; align-items: center; gap: 6px; background: ${COLORS.primary}; color: #fff; border: none; padding: 9px 15px; border-radius: 9px; font-size: 13px; font-weight: 600; cursor: pointer; white-space: nowrap; }
        .btn-primary:hover { background: #322c72; }
        .btn-ghost { display: inline-flex; align-items: center; gap: 6px; background: ${COLORS.panel}; color: ${COLORS.ink}; border: 1px solid ${COLORS.border}; padding: 9px 14px; border-radius: 9px; font-size: 13px; font-weight: 600; cursor: pointer; }
        .btn-ghost:hover { background: ${COLORS.canvas}; }
        .btn-danger { background: ${COLORS.coral}; color: #fff; border: none; padding: 9px 14px; border-radius: 9px; font-size: 13px; font-weight: 600; cursor: pointer; }

        .page-content { padding: 22px 28px 60px; display: flex; flex-direction: column; gap: 20px; max-width: 1320px; }

        /* Cards */
        .card { background: ${COLORS.panel}; border: 1px solid ${COLORS.border}; border-radius: 14px; overflow: hidden; }
        .card-header { display: flex; align-items: center; justify-content: space-between; padding: 18px 20px 12px; }
        .card-header h3 { font-size: 15.5px; font-weight: 600; }
        .card-header-sub { margin: 2px 0 0; font-size: 12px; color: ${COLORS.slate}; }
        .chart-card { padding: 4px 16px 16px; }
        .chart-card .card-header { padding: 14px 6px 6px; }

        .eyebrow { font-size: 11px; text-transform: uppercase; letter-spacing: .04em; color: ${COLORS.slate}; font-weight: 600; }
        .num-lg { font-family: 'IBM Plex Mono', monospace; font-size: 21px; font-weight: 500; margin-top: 4px; letter-spacing: -0.01em; }
        .sub-text { font-size: 11.5px; color: ${COLORS.slate}; margin-top: 4px; }
        .icon-chip { width: 30px; height: 30px; border-radius: 8px; display: flex; align-items: center; justify-content: center; }

        .grid-cards-5 { display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; }
        .grid-cards-7 { display: grid; grid-template-columns: repeat(7, 1fr); gap: 12px; }
        .grid-cards-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
        .grid-2col { display: grid; grid-template-columns: 1.4fr 1fr; gap: 18px; align-items: stretch; }

        .filter-row { display: flex; justify-content: flex-end; }
        .pill-select { display: flex; align-items: center; gap: 8px; background: ${COLORS.panel}; border: 1px solid ${COLORS.border}; padding: 7px 12px; border-radius: 20px; font-size: 12.5px; color: ${COLORS.slate}; }
        .pill-select select { border: none; background: transparent; font-size: 13px; font-weight: 600; color: ${COLORS.ink}; }

        .badge { display: inline-block; padding: 3px 9px; border-radius: 20px; font-size: 11.5px; font-weight: 600; white-space: nowrap; }
        .account-badge { display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 20px; font-size: 11.5px; font-weight: 600; border: 1px solid ${COLORS.border}; color: ${COLORS.inkSoft}; }
        .status-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
        .tag { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 20px; }
        .tag-green { background: ${COLORS.emeraldSoft}; color: ${COLORS.emerald}; }
        .tag-red { background: ${COLORS.coralSoft}; color: ${COLORS.coral}; }
        .tag-yellow { background: ${COLORS.amberSoft}; color: ${COLORS.amber}; }

        .table-wrap { overflow-x: auto; padding: 0 4px 6px; }
        .data-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .data-table th { text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: .03em; color: ${COLORS.slate}; font-weight: 600; padding: 10px 16px; border-bottom: 1px solid ${COLORS.border}; white-space: nowrap; }
        .data-table td { padding: 12px 16px; border-bottom: 1px solid ${COLORS.border}; color: ${COLORS.inkSoft}; white-space: nowrap; }
        .data-table tr:last-child td { border-bottom: none; }
        .data-table tr:hover td { background: ${COLORS.canvas}; }
        .cell-strong { color: ${COLORS.ink}; font-weight: 600; white-space: normal; min-width: 180px; }
        .sortable { cursor: pointer; user-select: none; display: table-cell; }
        .sortable svg { vertical-align: -2px; margin-left: 3px; opacity: .5; }
        .mini-flag { color: ${COLORS.amber}; font-weight: 500; font-size: 11px; }

        .type-pill { display: inline-flex; align-items: center; gap: 4px; font-size: 11.5px; font-weight: 600; padding: 3px 9px; border-radius: 20px; }
        .type-in { background: ${COLORS.emeraldSoft}; color: ${COLORS.emerald}; }
        .type-out { background: ${COLORS.coralSoft}; color: ${COLORS.coral}; }

        .row-actions { display: flex; gap: 4px; }
        .icon-btn-sm { width: 27px; height: 27px; border-radius: 7px; border: 1px solid ${COLORS.border}; background: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; color: ${COLORS.inkSoft}; }
        .icon-btn-sm:hover { background: ${COLORS.canvas}; }
        .icon-btn-sm:disabled { opacity: .4; cursor: not-allowed; }
        .icon-btn-danger:hover { background: ${COLORS.coralSoft}; color: ${COLORS.coral}; border-color: ${COLORS.coral}; }

        .toolbar { display: flex; flex-wrap: wrap; gap: 8px; padding: 0 20px 14px; }
        .search-box { display: flex; align-items: center; gap: 6px; border: 1px solid ${COLORS.border}; border-radius: 9px; padding: 7px 10px; flex: 1; min-width: 180px; color: ${COLORS.slate}; }
        .search-box input { border: none; outline: none; font-size: 13px; width: 100%; background: transparent; color: ${COLORS.ink}; }
        .input { border: 1px solid ${COLORS.border}; border-radius: 8px; padding: 9px 10px; font-size: 13px; background: #fff; color: ${COLORS.ink}; font-family: inherit; }
        .input-sm { padding: 7px 9px; font-size: 12.5px; }
        select.input { cursor: pointer; }

        .pagination { display: flex; align-items: center; justify-content: space-between; padding: 12px 20px 16px; }
        .pagination-info { font-size: 12px; color: ${COLORS.slate}; }
        .pagination-btns { display: flex; gap: 6px; }

        .empty-state-inline { padding: 30px 10px; text-align: center; color: ${COLORS.slate}; font-size: 13px; }

        .legend-list { padding: 0 20px 18px; display: flex; flex-direction: column; gap: 7px; }
        .legend-row { display: flex; align-items: center; gap: 8px; font-size: 12.5px; }
        .legend-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .legend-name { color: ${COLORS.inkSoft}; flex: 1; }
        .legend-val { font-family: 'IBM Plex Mono', monospace; font-weight: 500; color: ${COLORS.ink}; }

        .alert-list { display: flex; flex-direction: column; gap: 2px; padding: 4px 12px 16px; }
        .alert-item { display: flex; align-items: flex-start; gap: 9px; padding: 11px 12px; border-radius: 10px; font-size: 13px; }
        .alert-red { background: ${COLORS.coralSoft}; color: #7d2c22; }
        .alert-yellow { background: ${COLORS.amberSoft}; color: #6e4e15; }
        .alert-green { background: ${COLORS.emeraldSoft}; color: #17513a; }
        .alert-item svg { flex-shrink: 0; margin-top: 1px; }

        .mini-tx-list { display: flex; flex-direction: column; padding: 4px 10px 12px; }
        .mini-tx-row { display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: 9px; }
        .mini-tx-row:hover { background: ${COLORS.canvas}; }
        .mini-tx-icon { width: 30px; height: 30px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .mini-tx-info { display: flex; flex-direction: column; flex: 1; min-width: 0; }
        .mini-tx-desc { font-size: 13px; font-weight: 600; color: ${COLORS.ink}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .mini-tx-date { font-size: 11.5px; color: ${COLORS.slate}; }
        .mini-tx-amount { font-family: 'IBM Plex Mono', monospace; font-size: 13px; font-weight: 500; white-space: nowrap; }

        .callout { display: flex; align-items: flex-start; gap: 9px; padding: 12px 16px; border-radius: 10px; font-size: 12.5px; line-height: 1.5; }
        .callout-amber { background: ${COLORS.amberSoft}; color: #6e4e15; }
        .callout-blue { background: ${COLORS.primarySoft}; color: #2c265f; }
        .callout svg { flex-shrink: 0; margin-top: 2px; }

        .tab-row { display: flex; gap: 6px; }
        .tab-btn { padding: 8px 16px; border-radius: 9px; border: 1px solid ${COLORS.border}; background: #fff; font-size: 13px; font-weight: 600; color: ${COLORS.slate}; cursor: pointer; }
        .tab-btn-active { background: ${COLORS.ink}; color: #fff; border-color: ${COLORS.ink}; }

        .event-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 14px; }
        .event-card { text-align: left; cursor: pointer; padding: 18px; display: flex; flex-direction: column; gap: 10px; }
        .event-card:hover { border-color: ${COLORS.primary}; box-shadow: 0 2px 10px rgba(59,52,134,0.08); }
        .event-card-top { display: flex; align-items: center; justify-content: space-between; }
        .event-card-icon { width: 34px; height: 34px; border-radius: 9px; background: ${COLORS.goldSoft}; color: ${COLORS.gold}; display: flex; align-items: center; justify-content: center; }
        .event-card h4 { font-size: 15px; font-weight: 600; }
        .event-card-metrics { display: flex; justify-content: space-between; gap: 6px; padding-top: 6px; border-top: 1px dashed ${COLORS.border}; }
        .event-card-metrics > div { display: flex; flex-direction: column; gap: 2px; }
        .event-card-cta { font-size: 12px; font-weight: 600; color: ${COLORS.primary}; display: flex; align-items: center; gap: 3px; margin-top: 2px; }

        .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; }
        .product-card { padding: 18px; display: flex; flex-direction: column; gap: 12px; }
        .product-card h4 { font-size: 15px; font-weight: 600; }
        .product-metrics { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .product-metrics > div, .event-card-metrics > div { display: flex; flex-direction: column; gap: 2px; }
        .pm-label { font-size: 10.5px; text-transform: uppercase; letter-spacing: .03em; color: ${COLORS.slate}; font-weight: 600; }
        .pm-value { font-family: 'IBM Plex Mono', monospace; font-size: 13px; font-weight: 500; color: ${COLORS.ink}; }
        .product-result { display: flex; justify-content: space-between; gap: 8px; padding: 10px 12px; border-radius: 9px; }

        .back-link { display: inline-flex; align-items: center; gap: 6px; background: none; border: none; color: ${COLORS.slate}; font-size: 13px; font-weight: 600; cursor: pointer; padding: 0; width: fit-content; }
        .back-link:hover { color: ${COLORS.primary}; }
        .event-detail-header { display: flex; align-items: center; gap: 12px; }
        .event-detail-icon { width: 44px; height: 44px; border-radius: 11px; background: ${COLORS.goldSoft}; color: ${COLORS.gold}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

        .report-layout { display: grid; grid-template-columns: 220px 1fr; gap: 18px; align-items: start; }
        .report-nav { display: flex; flex-direction: column; gap: 2px; background: ${COLORS.panel}; border: 1px solid ${COLORS.border}; border-radius: 14px; padding: 8px; position: sticky; top: 90px; }
        .report-nav-item { text-align: left; padding: 9px 11px; border-radius: 8px; border: none; background: transparent; font-size: 13px; font-weight: 500; color: ${COLORS.inkSoft}; cursor: pointer; }
        .report-nav-item:hover { background: ${COLORS.canvas}; }
        .report-nav-active { background: ${COLORS.primarySoft}; color: ${COLORS.primary}; font-weight: 600; }
        .report-content { padding-bottom: 16px; }

        /* Modal */
        .modal-overlay { position: fixed; inset: 0; background: rgba(15,12,32,0.5); display: flex; align-items: center; justify-content: center; z-index: 100; padding: 16px; }
        .modal-panel { background: #fff; border-radius: 16px; width: 100%; max-width: 460px; max-height: 88vh; overflow-y: auto; }
        .modal-wide { max-width: 640px; }
        .modal-header { display: flex; align-items: center; justify-content: space-between; padding: 18px 22px; border-bottom: 1px solid ${COLORS.border}; }
        .modal-header h3 { font-size: 16px; }
        .modal-body { padding: 20px 22px; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .form-grid-1 { grid-template-columns: 1fr; }
        .field { display: flex; flex-direction: column; gap: 5px; }
        .field-label { font-size: 12px; font-weight: 600; color: ${COLORS.slate}; }
        .modal-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }
        .confirm-text { font-size: 13.5px; color: ${COLORS.inkSoft}; line-height: 1.6; }

        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-between { justify-content: space-between; }
        .gap-2 { gap: 8px; }
        .gap-3 { gap: 12px; }
        .mb-2 { margin-bottom: 8px; }

        @media (max-width: 1080px) {
          .grid-cards-5, .grid-cards-7, .grid-cards-4 { grid-template-columns: repeat(3, 1fr); }
          .grid-2col { grid-template-columns: 1fr; }
          .report-layout { grid-template-columns: 1fr; }
          .report-nav { position: static; flex-direction: row; overflow-x: auto; }
        }
        @media (max-width: 720px) {
          .sidebar { position: fixed; left: -260px; top: 0; transition: left .2s ease; box-shadow: 4px 0 24px rgba(0,0,0,0.25); }
          .sidebar-open { left: 0; }
          .sidebar-scrim { display: block; position: fixed; inset: 0; background: rgba(0,0,0,0.4); z-index: 39; }
          .topbar-menu-btn { display: flex; }
          .grid-cards-5, .grid-cards-7, .grid-cards-4 { grid-template-columns: repeat(2, 1fr); }
          .page-content { padding: 16px 14px 40px; }
          .topbar { padding: 14px 16px; }
          .form-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <Sidebar page={page} setPage={setPage} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="main-area">
        <TopBar title={t} subtitle={s} onAdd={page === "caixa" ? null : null} setMobileOpen={setMobileOpen} />

        {page === "dashboard" && (
          <DashboardPage
            txs={txs} monthly={monthly} categoryTotals={categoryTotals} eventSummaries={eventSummaries}
            products={products} receivables={receivables} negativeBalanceMonths={negativeBalanceMonths}
            accountTotals={accountTotals} totals={totals}
          />
        )}
        {page === "caixa" && (
          <CaixaPage txs={txs} setTxs={setTxsRaw} events={EVENTS_SEED} totals={totals} accountTotals={accountTotals} />
        )}
        {page === "cantinas" && (
          <CantinasPage events={EVENTS_SEED} txs={txs} products={PRODUCTS_RAW} eventSummaries={eventSummaries} />
        )}
        {page === "estoque" && (
          <EstoquePage inventory={inventory} setInventory={setInventory} />
        )}
        {page === "relatorios" && (
          <RelatoriosPage monthly={monthly} txs={txs} eventSummaries={eventSummaries} products={PRODUCTS_RAW} receivables={receivables} inventory={inventory} />
        )}
      </div>
    </div>
  );
}
