"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type SectionType = "predefined" | "custom"

export interface TitlePageSettings {
  backgroundImagePosition: "full" | "left" | "right" | "top" | "bottom" | "center"
  backgroundImageSize: "cover" | "contain" | "stretch"
  backgroundImageOpacity: number
  reportTitlePosition: {
    x: number
    y: number
    width: number
    height: number
  }
  reportTitleStyle: {
    fontSize: string
    fontWeight: string
    color: string
    textAlign: "left" | "center" | "right"
  }
  customElements: Array<{
    id: string
    type: "text" | "subtitle" | "date" | "custom"
    content: string
    position: {
      x: number
      y: number
      width: number
      height: number
    }
    style: {
      fontSize: string
      fontWeight: string
      color: string
      textAlign: "left" | "center" | "right"
    }
  }>
}

export interface IndexPageSettings {
  backgroundImage: string | null
  backgroundImagePosition: "full" | "left" | "right" | "top" | "bottom" | "center"
  backgroundImageSize: "cover" | "contain" | "stretch"
  backgroundImageOpacity: number
  layoutStyle: "text-only" | "image-left" | "image-right"
  layoutImage: string | null
  layoutImageOpacity: number
  titlePosition: {
    x: number
    y: number
    width: number
    height: number
  }
  titleStyle: {
    fontSize: string
    fontWeight: string
    color: string
    textAlign: "left" | "center" | "right"
  }
  contentPosition: {
    x: number
    y: number
    width: number
    height: number
  }
  contentStyle: {
    fontSize: string
    fontWeight: string
    color: string
    lineHeight: string
    spacing: string
  }
  customElements: Array<{
    id: string
    type: "text" | "subtitle" | "date" | "custom"
    content: string
    position: {
      x: number
      y: number
      width: number
      height: number
    }
    style: {
      fontSize: string
      fontWeight: string
      color: string
      textAlign: "left" | "center" | "right"
    }
  }>
  tableEntries: Array<{
    id: string
    title: string
    pageNumber: number
    level: number
    enabled: boolean
  }>
}

export interface Section {
  id: string
  name: string
  type: SectionType
  enabled: boolean
  order: number
  titlePageSettings?: TitlePageSettings
  indexPageSettings?: IndexPageSettings
  components: Array<{
    id: string
    type: string
    position: {
      x: number
      y: number
      width: number
      height: number
    }
    properties: Record<string, any>
  }>
}

export type GlobalConfig = {
  layout: {
    pageSize: "a4" | "letter" | "legal"
    orientation: "portrait" | "landscape"
    margins: number
    sectionSpacing: "compact" | "medium" | "relaxed"
    sectionDividers: "none" | "line" | "space"
    dividerStyle?: "solid" | "dashed" | "dotted"
    includeTitlePage: boolean
    includeTableOfContents: boolean
    sectionNumbering: boolean
    columnLayout: "single" | "two" | "mixed"
  }
  headerFooter: {
    showHeader: boolean
    headerStyle: "logo-left" | "logo-center" | "logo-right"
    headerContent: Array<{ type: string; format: string }>
    headerBorder: boolean
    headerHeight: "small" | "medium" | "large" | "custom"
    showOnFirstPage: boolean
    showFooter: boolean
    footerStyle: "standard" | "disclaimer"
    footerContent: Array<{ type: string; format: string }>
    footerBorder: boolean
    footerHeight: "small" | "medium" | "large" | "custom"
    specialLastPageFooter: boolean
  }
  branding: {
    logo: string | null
    titlePageBackground: string | null
    backgroundOpacity: string
    useWatermark: boolean
    headingFont: string
    bodyFont: string
    fontSizeScale: "small" | "medium" | "large"
    headingSizes: {
      h1: { size: string; weight: string }
      h2: { size: string; weight: string }
    }
    bodyTextSize: { size: string; weight: string }
    captionTextSize: { size: string; weight: string }
  }
  colorTheme: {
    theme: "blue" | "green" | "purple" | "custom"
    primaryColor: string
    secondaryColor: string
    accentColor: string
    backgroundColor: string
    chartPalette: "default" | "monochrome" | "custom"
    useConsistentColors: boolean
    chartStyle: "flat" | "gradient" | "pastel"
    headingTextColor: string
    bodyTextColor: string
    mutedTextColor: string
    linkColor: string
    positiveValueColor: string
    negativeValueColor: string
    tableStyle: "bordered" | "striped" | "minimal"
    tableHeaderBg: boolean
    tableBorders: boolean
    tableHeaderAlignment: "left" | "center" | "right"
    numericValueAlignment: "left" | "center" | "right"
  }
  pagination: {
    format: "standard" | "of-total" | "numeric"
    position: "footer-left" | "footer-center" | "footer-right"
    customFormat: string
    startFromFirstPage: boolean
    numberingStyle: "arabic" | "roman-lower" | "roman-upper" | "alpha-lower" | "alpha-upper"
    sectionBasedNumbering: boolean
  }
  sections: Section[]
}

const defaultTitlePageSettings: TitlePageSettings = {
  backgroundImagePosition: "full",
  backgroundImageSize: "cover",
  backgroundImageOpacity: 50,
  reportTitlePosition: {
    x: 50,
    y: 200,
    width: 400,
    height: 80,
  },
  reportTitleStyle: {
    fontSize: "32",
    fontWeight: "bold",
    color: "#0F172A",
    textAlign: "center",
  },
  customElements: [
    {
      id: "subtitle",
      type: "subtitle",
      content: "Q1 2024 Performance Report",
      position: {
        x: 50,
        y: 300,
        width: 400,
        height: 40,
      },
      style: {
        fontSize: "20",
        fontWeight: "normal",
        color: "#334155",
        textAlign: "center",
      },
    },
    {
      id: "client-name",
      type: "text",
      content: "John Doe",
      position: {
        x: 50,
        y: 400,
        width: 400,
        height: 30,
      },
      style: {
        fontSize: "16",
        fontWeight: "normal",
        color: "#64748B",
        textAlign: "center",
      },
    },
    {
      id: "account-number",
      type: "text",
      content: "Account #12345",
      position: {
        x: 50,
        y: 440,
        width: 400,
        height: 30,
      },
      style: {
        fontSize: "14",
        fontWeight: "normal",
        color: "#64748B",
        textAlign: "center",
      },
    },
  ],
}

const defaultIndexPageSettings: IndexPageSettings = {
  backgroundImage: null,
  backgroundImagePosition: "full",
  backgroundImageSize: "cover",
  backgroundImageOpacity: 0,
  layoutStyle: "text-only",
  layoutImage: null,
  layoutImageOpacity: 100,
  titlePosition: {
    x: 50,
    y: 50,
    width: 400,
    height: 60,
  },
  titleStyle: {
    fontSize: "24",
    fontWeight: "bold",
    color: "#0F172A",
    textAlign: "left",
  },
  contentPosition: {
    x: 50,
    y: 120,
    width: 500,
    height: 500,
  },
  contentStyle: {
    fontSize: "14",
    fontWeight: "normal",
    color: "#334155",
    lineHeight: "1.8",
    spacing: "8",
  },
  customElements: [],
  tableEntries: [
    { id: "entry-1", title: "Portfolio Overview", pageNumber: 3, level: 1, enabled: true },
    { id: "entry-2", title: "Performance by Asset Class", pageNumber: 4, level: 1, enabled: true },
    { id: "entry-3", title: "Currency Exposure", pageNumber: 5, level: 1, enabled: true },
    { id: "entry-4", title: "Equity", pageNumber: 6, level: 1, enabled: true },
    { id: "entry-5", title: "Fixed Income", pageNumber: 8, level: 1, enabled: true },
    { id: "entry-6", title: "Direct Investments", pageNumber: 10, level: 1, enabled: true },
    { id: "entry-7", title: "Hedge Funds", pageNumber: 12, level: 1, enabled: true },
    { id: "entry-8", title: "Private Equity & Venture Capital", pageNumber: 14, level: 1, enabled: true },
    { id: "entry-9", title: "Cash", pageNumber: 16, level: 1, enabled: true },
    { id: "entry-10", title: "Balance Sheet", pageNumber: 18, level: 1, enabled: true },
    { id: "entry-11", title: "Returns Since Inception", pageNumber: 19, level: 1, enabled: true },
    { id: "entry-12", title: "Disclaimers", pageNumber: 20, level: 1, enabled: true },
  ],
}

const defaultSections: Section[] = [
  {
    id: "title",
    name: "Title",
    type: "predefined",
    enabled: true,
    order: 0,
    titlePageSettings: defaultTitlePageSettings,
    components: [],
  },
  {
    id: "index",
    name: "Index",
    type: "predefined",
    enabled: true,
    order: 1,
    indexPageSettings: defaultIndexPageSettings,
    components: [],
  },
  {
    id: "summary",
    name: "Summary",
    type: "predefined",
    enabled: true,
    order: 2,
    components: [],
  },
  {
    id: "allocations",
    name: "Allocations",
    type: "predefined",
    enabled: true,
    order: 3,
    components: [],
  },
  {
    id: "performance-overview",
    name: "Performance Overview",
    type: "predefined",
    enabled: true,
    order: 4,
    components: [],
  },
  {
    id: "analytics",
    name: "Analytics",
    type: "predefined",
    enabled: true,
    order: 5,
    components: [],
  },
  {
    id: "holding-positions",
    name: "Holding Positions",
    type: "predefined",
    enabled: true,
    order: 6,
    components: [],
  },
  {
    id: "transactions",
    name: "Transactions",
    type: "predefined",
    enabled: true,
    order: 7,
    components: [],
  },
  {
    id: "forex-abbreviations",
    name: "Forex & Abbreviations",
    type: "predefined",
    enabled: true,
    order: 8,
    components: [],
  },
  {
    id: "disclaimers",
    name: "Disclaimers",
    type: "predefined",
    enabled: true,
    order: 9,
    components: [],
  },
]

const defaultGlobalConfig: GlobalConfig = {
  layout: {
    pageSize: "a4",
    orientation: "portrait",
    margins: 20,
    sectionSpacing: "medium",
    sectionDividers: "line",
    dividerStyle: "solid",
    includeTitlePage: true,
    includeTableOfContents: true,
    sectionNumbering: true,
    columnLayout: "single",
  },
  headerFooter: {
    showHeader: true,
    headerStyle: "logo-left",
    headerContent: [
      { type: "client-name", format: "{client.name}" },
      { type: "report-date", format: "{report.date, 'MMM DD, YYYY'}" },
    ],
    headerBorder: true,
    headerHeight: "medium",
    showOnFirstPage: true,
    showFooter: true,
    footerStyle: "standard",
    footerContent: [
      { type: "page-number", format: "Page {page} of {total}" },
      { type: "disclaimer", format: "Confidential" },
    ],
    footerBorder: true,
    footerHeight: "medium",
    specialLastPageFooter: false,
  },
  branding: {
    logo: "/images/default-logo.jpg",
    titlePageBackground: "/images/default-title-background.jpg",
    backgroundOpacity: "50",
    useWatermark: false,
    headingFont: "arial",
    bodyFont: "calibri",
    fontSizeScale: "medium",
    headingSizes: {
      h1: { size: "24", weight: "bold" },
      h2: { size: "20", weight: "semibold" },
    },
    bodyTextSize: { size: "11", weight: "normal" },
    captionTextSize: { size: "9", weight: "normal" },
  },
  colorTheme: {
    theme: "blue",
    primaryColor: "#2563EB",
    secondaryColor: "#334155",
    accentColor: "#38BDF8",
    backgroundColor: "#FFFFFF",
    chartPalette: "default",
    useConsistentColors: true,
    chartStyle: "flat",
    headingTextColor: "#0F172A",
    bodyTextColor: "#334155",
    mutedTextColor: "#64748B",
    linkColor: "#2563EB",
    positiveValueColor: "#16A34A",
    negativeValueColor: "#DC2626",
    tableStyle: "bordered",
    tableHeaderBg: true,
    tableBorders: true,
    tableHeaderAlignment: "left",
    numericValueAlignment: "right",
  },
  pagination: {
    format: "of-total",
    position: "footer-center",
    customFormat: "Page {page} of {total}",
    startFromFirstPage: false,
    numberingStyle: "arabic",
    sectionBasedNumbering: false,
  },
  sections: defaultSections,
}

type GlobalConfigContextType = {
  config: GlobalConfig
  updateConfig: (section: keyof GlobalConfig, values: Partial<GlobalConfig[keyof GlobalConfig]>) => void
  updateSection: (sectionId: string, values: Partial<Section>) => void
  updateTitlePageSettings: (sectionId: string, settings: Partial<TitlePageSettings>) => void
  addTitlePageElement: (sectionId: string, element: Omit<TitlePageSettings["customElements"][0], "id">) => void
  updateTitlePageElement: (
    sectionId: string,
    elementId: string,
    values: Partial<TitlePageSettings["customElements"][0]>,
  ) => void
  removeTitlePageElement: (sectionId: string, elementId: string) => void
  updateIndexPageSettings: (sectionId: string, settings: Partial<IndexPageSettings>) => void
  addIndexPageElement: (sectionId: string, element: Omit<IndexPageSettings["customElements"][0], "id">) => void
  updateIndexPageElement: (
    sectionId: string,
    elementId: string,
    values: Partial<IndexPageSettings["customElements"][0]>,
  ) => void
  removeIndexPageElement: (sectionId: string, elementId: string) => void
  addIndexTableEntry: (sectionId: string, entry: Omit<IndexPageSettings["tableEntries"][0], "id">) => void
  updateIndexTableEntry: (
    sectionId: string,
    entryId: string,
    values: Partial<IndexPageSettings["tableEntries"][0]>,
  ) => void
  removeIndexTableEntry: (sectionId: string, entryId: string) => void
  reorderIndexTableEntries: (sectionId: string, entries: IndexPageSettings["tableEntries"]) => void
  addSection: (section: Omit<Section, "id" | "order">) => void
  removeSection: (sectionId: string) => void
  reorderSections: (sections: Section[]) => void
  addComponentToSection: (sectionId: string, component: Omit<Section["components"][0], "id">) => void
  updateComponentInSection: (sectionId: string, componentId: string, values: Partial<Section["components"][0]>) => void
  removeComponentFromSection: (sectionId: string, componentId: string) => void
  resetConfig: () => void
}

const GlobalConfigContext = createContext<GlobalConfigContextType | undefined>(undefined)

export function GlobalConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<GlobalConfig>(defaultGlobalConfig)

  // Load saved config from localStorage on initial render
  useEffect(() => {
    const savedConfig = localStorage.getItem("statementBuilderConfig")
    if (savedConfig) {
      try {
        setConfig(JSON.parse(savedConfig))
      } catch (error) {
        console.error("Failed to parse saved config:", error)
      }
    }
  }, [])

  // Save config to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("statementBuilderConfig", JSON.stringify(config))
  }, [config])

  const updateConfig = (section: keyof GlobalConfig, values: Partial<GlobalConfig[keyof GlobalConfig]>) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      [section]: {
        ...prevConfig[section],
        ...values,
      },
    }))
  }

  const updateSection = (sectionId: string, values: Partial<Section>) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) => (section.id === sectionId ? { ...section, ...values } : section)),
    }))
  }

  const updateTitlePageSettings = (sectionId: string, settings: Partial<TitlePageSettings>) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              titlePageSettings: {
                ...section.titlePageSettings,
                ...settings,
              } as TitlePageSettings,
            }
          : section,
      ),
    }))
  }

  const addTitlePageElement = (sectionId: string, element: Omit<TitlePageSettings["customElements"][0], "id">) => {
    const elementId = `element-${Date.now()}`

    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              titlePageSettings: {
                ...section.titlePageSettings,
                customElements: [...(section.titlePageSettings?.customElements || []), { ...element, id: elementId }],
              } as TitlePageSettings,
            }
          : section,
      ),
    }))
  }

  const updateTitlePageElement = (
    sectionId: string,
    elementId: string,
    values: Partial<TitlePageSettings["customElements"][0]>,
  ) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              titlePageSettings: {
                ...section.titlePageSettings,
                customElements: section.titlePageSettings?.customElements?.map((element) =>
                  element.id === elementId ? { ...element, ...values } : element,
                ),
              } as TitlePageSettings,
            }
          : section,
      ),
    }))
  }

  const removeTitlePageElement = (sectionId: string, elementId: string) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              titlePageSettings: {
                ...section.titlePageSettings,
                customElements: section.titlePageSettings?.customElements?.filter(
                  (element) => element.id !== elementId,
                ),
              } as TitlePageSettings,
            }
          : section,
      ),
    }))
  }

  const updateIndexPageSettings = (sectionId: string, settings: Partial<IndexPageSettings>) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              indexPageSettings: {
                ...section.indexPageSettings,
                ...settings,
              } as IndexPageSettings,
            }
          : section,
      ),
    }))
  }

  const addIndexPageElement = (sectionId: string, element: Omit<IndexPageSettings["customElements"][0], "id">) => {
    const elementId = `element-${Date.now()}`

    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              indexPageSettings: {
                ...section.indexPageSettings,
                customElements: [...(section.indexPageSettings?.customElements || []), { ...element, id: elementId }],
              } as IndexPageSettings,
            }
          : section,
      ),
    }))
  }

  const updateIndexPageElement = (
    sectionId: string,
    elementId: string,
    values: Partial<IndexPageSettings["customElements"][0]>,
  ) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              indexPageSettings: {
                ...section.indexPageSettings,
                customElements: section.indexPageSettings?.customElements?.map((element) =>
                  element.id === elementId ? { ...element, ...values } : element,
                ),
              } as IndexPageSettings,
            }
          : section,
      ),
    }))
  }

  const removeIndexPageElement = (sectionId: string, elementId: string) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              indexPageSettings: {
                ...section.indexPageSettings,
                customElements: section.indexPageSettings?.customElements?.filter(
                  (element) => element.id !== elementId,
                ),
              } as IndexPageSettings,
            }
          : section,
      ),
    }))
  }

  const addIndexTableEntry = (sectionId: string, entry: Omit<IndexPageSettings["tableEntries"][0], "id">) => {
    const entryId = `entry-${Date.now()}`

    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              indexPageSettings: {
                ...section.indexPageSettings,
                tableEntries: [...(section.indexPageSettings?.tableEntries || []), { ...entry, id: entryId }],
              } as IndexPageSettings,
            }
          : section,
      ),
    }))
  }

  const updateIndexTableEntry = (
    sectionId: string,
    entryId: string,
    values: Partial<IndexPageSettings["tableEntries"][0]>,
  ) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              indexPageSettings: {
                ...section.indexPageSettings,
                tableEntries: section.indexPageSettings?.tableEntries?.map((entry) =>
                  entry.id === entryId ? { ...entry, ...values } : entry,
                ),
              } as IndexPageSettings,
            }
          : section,
      ),
    }))
  }

  const removeIndexTableEntry = (sectionId: string, entryId: string) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              indexPageSettings: {
                ...section.indexPageSettings,
                tableEntries: section.indexPageSettings?.tableEntries?.filter((entry) => entry.id !== entryId),
              } as IndexPageSettings,
            }
          : section,
      ),
    }))
  }

  const reorderIndexTableEntries = (sectionId: string, entries: IndexPageSettings["tableEntries"]) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              indexPageSettings: {
                ...section.indexPageSettings,
                tableEntries: entries,
              } as IndexPageSettings,
            }
          : section,
      ),
    }))
  }

  const addSection = (section: Omit<Section, "id" | "order">) => {
    const id = `custom-${Date.now()}`
    const order = Math.max(...config.sections.map((s) => s.order), 0) + 1

    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: [...prevConfig.sections, { ...section, id, order }],
    }))
  }

  const removeSection = (sectionId: string) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.filter((section) => section.id !== sectionId),
    }))
  }

  const reorderSections = (sections: Section[]) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections,
    }))
  }

  const addComponentToSection = (sectionId: string, component: Omit<Section["components"][0], "id">) => {
    const componentId = `${component.type}-${Date.now()}`

    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              components: [...section.components, { ...component, id: componentId }],
            }
          : section,
      ),
    }))
  }

  const updateComponentInSection = (
    sectionId: string,
    componentId: string,
    values: Partial<Section["components"][0]>,
  ) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              components: section.components.map((component) =>
                component.id === componentId ? { ...component, ...values } : component,
              ),
            }
          : section,
      ),
    }))
  }

  const removeComponentFromSection = (sectionId: string, componentId: string) => {
    setConfig((prevConfig) => ({
      ...prevConfig,
      sections: prevConfig.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              components: section.components.filter((component) => component.id !== componentId),
            }
          : section,
      ),
    }))
  }

  const resetConfig = () => {
    setConfig(defaultGlobalConfig)
  }

  return (
    <GlobalConfigContext.Provider
      value={{
        config,
        updateConfig,
        updateSection,
        updateTitlePageSettings,
        addTitlePageElement,
        updateTitlePageElement,
        removeTitlePageElement,
        updateIndexPageSettings,
        addIndexPageElement,
        updateIndexPageElement,
        removeIndexPageElement,
        addIndexTableEntry,
        updateIndexTableEntry,
        removeIndexTableEntry,
        reorderIndexTableEntries,
        addSection,
        removeSection,
        reorderSections,
        addComponentToSection,
        updateComponentInSection,
        removeComponentFromSection,
        resetConfig,
      }}
    >
      {children}
    </GlobalConfigContext.Provider>
  )
}

export function useGlobalConfig() {
  const context = useContext(GlobalConfigContext)
  if (context === undefined) {
    throw new Error("useGlobalConfig must be used within a GlobalConfigProvider")
  }
  return context
}
