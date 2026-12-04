<template>
  <component :is="vuetifyOn ? 'v-app' : 'div'" id="root">
    <component :is="vuetifyOn ? 'v-main' : 'div'">
      <div v-if="vuetifyOn" id="vuetify-own">
        <v-layout row class="flex-probe"><v-flex xs6 class="own-flex">A</v-flex><v-flex xs6>B</v-flex></v-layout>
        <div class="own-round rounded-lg px-3">Блок</div>
        <v-btn color="primary" class="own-btn" @click="dialog = true">Окно Vuetify</v-btn>
        <v-dialog v-model="dialog" width="400">
          <v-card class="pa-4">
            <MgcSelectField v-model="size" />
          </v-card>
        </v-dialog>
      </div>

      <div id="kit" style="width: 900px; padding: 16px">
        <Card data-t="card" class="my-card">
          <CardHeader>
            <CardTitle data-t="card-title">Заявка {{ count }}</CardTitle>
            <CardAction><StatusBadge data-t="badge" status="in_progress" /></CardAction>
          </CardHeader>
          <CardContent data-t="card-content">
            <Field>
              <FieldLabel for="name" data-t="label">Название</FieldLabel>
              <Input id="name" v-model="name" data-t="input" />
            </Field>
            <p data-t="own-p">{{ name }}</p>
          </CardContent>
        </Card>
        <Button data-t="btn" @click="count++"><PlusIcon data-icon="inline-start" data-t="icon" />Добавить</Button>
        <Button data-t="btn-link" as="a" href="#" variant="outline">Ссылка</Button>
        <MgcSwitch v-model="on" data-t="switch" aria-label="Вкл" />
        <Checkbox v-model="on" data-t="checkbox" aria-label="Флажок" />
        <Tabs default-value="a">
          <TabsList data-t="tabs"><TabsTrigger value="a" data-t="tab">Один</TabsTrigger><TabsTrigger value="b">Два</TabsTrigger></TabsList>
          <TabsContent value="a">Первая</TabsContent>
        </Tabs>
        <StatCard data-t="stat" label="Выпуск" :value="1284" unit="шт" :delta="4.2" :chart="{ type: 'bars', data: [3, 5, 4, 8] }" />
        <DataTable :columns="columns" :data="rows" caption="Заявки" @row-click="opened = $event.id">
          <template #toolbar-actions><Button>Новая</Button></template>
        </DataTable>
        <output id="opened">{{ opened }}</output>
        <button id="add-row" @click="rows.push({ id: 'ЗН-3', status: 'done' })">строка</button>
        <div style="width: 500px">
          <ChartContainer :config="{ v: { label: 'Выпуск', color: 'var(--chart-1)' } }" class="chart-box">
            <LineChart :data="series"><XAxis data-key="d" /><YAxis /><ChartTooltip /><MgcLine data-key="v" stroke="var(--color-v)" /></LineChart>
          </ChartContainer>
        </div>
        <div style="position: relative; width: 360px"><BottomNav v-model="tab" :items="nav" /></div>
        <Dialog :open.sync="open">
          <DialogTrigger as-child><Button variant="outline" data-t="dlg">Окно кита</Button></DialogTrigger>
          <DialogContent data-t="dialog"><DialogTitle>Окно</DialogTitle><DialogDescription>Текст</DialogDescription></DialogContent>
        </Dialog>
        <Button id="toast" @click="toast.success('Готово')">Уведомление</Button>
        <ThemeProvider default-theme="light"><ThemeProbe /></ThemeProvider>
      </div>
    </component>
    <Toaster />
  </component>
</template>

<script>
import {
  BottomNav, Button, Card, CardAction, CardContent, CardHeader, CardTitle, ChartContainer, ChartTooltip, Checkbox, DataTable, Dialog,
  DialogContent, DialogDescription, DialogTitle, DialogTrigger, Field, FieldLabel, h, Input, MgcSwitch, sortableHeader, StatCard,
  StatusBadge, Tabs, TabsContent, TabsList, TabsTrigger, ThemeProvider, toast, Toaster,
} from "@mgc/ui-vue2"
import { LineChart, MgcLine, XAxis, YAxis } from "@mgc/ui-vue2/charts"
import { HouseIcon, PlusIcon } from "@mgc/ui-vue2/icons"
import MgcSelectField from "./SelectField.vue"
import ThemeProbe from "./ThemeProbe.vue"

export default {
  components: {
    BottomNav, Button, Card, CardAction, CardContent, CardHeader, CardTitle, ChartContainer, ChartTooltip, Checkbox, DataTable, Dialog,
    DialogContent, DialogDescription, DialogTitle, DialogTrigger, Field, FieldLabel, Input, MgcSwitch, StatCard, StatusBadge, Tabs,
    TabsContent, TabsList, TabsTrigger, ThemeProvider, Toaster, LineChart, MgcLine, XAxis, YAxis, PlusIcon, MgcSelectField, ThemeProbe,
  },
  data: () => ({
    vuetifyOn: !location.search.includes("plain"),
    dialog: false, open: false, name: "Насос", on: true, count: 1, size: "m", opened: "", tab: "home",
    nav: [{ id: "home", label: "Главная", icon: HouseIcon }, { id: "add", label: "Добавить", icon: PlusIcon }],
    series: [{ d: "Пн", v: 10 }, { d: "Вт", v: 20 }, { d: "Ср", v: 15 }],
    rows: [{ id: "ЗН-1", status: "new" }, { id: "ЗН-2", status: "stopped" }],
    columns: [
      { accessorKey: "id", header: sortableHeader("Номер"), meta: { label: "Номер" } },
      { accessorKey: "status", header: "Статус", meta: { label: "Статус" }, cell: ({ getValue }) => h(StatusBadge, { status: getValue() }) },
    ],
  }),
  methods: { toast: undefined },
  created() { this.toast = toast },
}
</script>

<style scoped>
.my-card { margin-bottom: 8px; }
.chart-box { height: 200px; }
</style>
