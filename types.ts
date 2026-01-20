
export interface AnalysisResult {
  gramatika: {
    status: '✔️ E saktë' | '⚠️ Ka gabime' | '❌ E pasaktë';
    shpjegimi: string;
  };
  morfologjia: {
    status: '✔️ E saktë' | '⚠️ Ka gabime' | '❌ E pasaktë';
    shpjegimi: string;
  };
  etika: {
    status: '✔️ Etikisht e pranueshme' | '⚠️ Problem etike' | '❌ Jo etike';
    shpjegimi: string;
  };
  komentIPermiresuar: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
