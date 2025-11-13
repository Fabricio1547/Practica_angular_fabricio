import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { StockAdd } from '../../components/stockAdd/stockAdd';
import { StockList } from '../../components/stockList/stockList';
import { StockService } from '../../services/stockService';

@Component({
  selector: 'app-stock-reactivo',
  imports: [StockAdd, StockList],

  templateUrl: './stockReactivo.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class StockReactivo {
  public stockService = inject(StockService);
}
