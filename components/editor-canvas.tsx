import type React from "react"
import { AssetClassDistribution } from "./widgets/asset-class-distribution"
import { SubAssetDistribution } from "./widgets/sub-asset-distribution"
import { CurrencyDistribution } from "@/components/widgets/currency-distribution"

interface EditorCanvasProps {
  componentType: string
}

const EditorCanvas: React.FC<EditorCanvasProps> = ({ componentType }) => {
  console.log("componentType62", componentType)
  const renderComponent = () => {
    console.log("componentType", componentType)
    switch (componentType) {
      case "asset-class-distribution":
        return <AssetClassDistribution />
      case "sub-asset-distribution":
        return <SubAssetDistribution />
      case "currency-distribution":
        return <CurrencyDistribution />
      default:
        return <div>Unknown Component</div>
    }
  }

  return <div>{renderComponent()}</div>
}

export default EditorCanvas
