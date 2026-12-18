import { AllWidgetSettingProps } from 'jimu-for-builder'
import { SettingSection, SettingRow } from 'jimu-ui/advanced/setting-components'
import { Alert  } from 'jimu-ui'
import { IMConfig } from '../config'

export default function Setting(props: AllWidgetSettingProps<IMConfig>) {
  return (
    <div className="widget-setting-custom p-2">
      <SettingSection title="How to Use This Widget">
        <SettingRow>
          <Alert
            type="info"
            text="1. Click the Browse button."
            fullWidth
          />
        </SettingRow>
        <SettingRow>
          <Alert
            type="info"
            text="2. Select a zip file."
            fullWidth
          />
        </SettingRow>
        <SettingRow>
          <Alert
            type="info"
            text="3. Click the Upload to ArcGIS button."
            fullWidth
          />
        </SettingRow>
        <SettingRow>
          <Alert
            type="info"
            text="The zip file will be added to your ArcGIS account."
            fullWidth
          />
        </SettingRow>
      </SettingSection>
    </div>
  )
}