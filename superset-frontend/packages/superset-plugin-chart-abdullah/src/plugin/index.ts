import { ChartMetadata, ChartPlugin } from '@superset-ui/core';
import SupersetPluginChartAbdullah from '../SupersetPluginChartAbdullah';

const metadata = new ChartMetadata({
  name: 'Abdullah - Hello World',
  description: 'A simple hello world chart plugin for Abdullah Coşkuner',
  useLegacyApi: false,
  credits: ['Abdullah Coşkuner'],
  category: 'Custom',
  supportedNumberFormat: [],
  image: '',
});

export default class SupersetPluginChartAbdullahPlugin extends ChartPlugin {
  constructor() {
    super({
      metadata,
      loadChart: () => Promise.resolve(SupersetPluginChartAbdullah),
    });
  }
}
