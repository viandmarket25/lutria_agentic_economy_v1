

class TradeArea {
    constructor( containerRef, candlestickChart, candlestickSeries, options ) {
        this.trades = null;
        this.containerRef = containerRef;
        this.candlestickChart = candlestickChart;
        this.candlestickSeries = candlestickSeries;
        this.infoBoxUI = {}; 
        this.timeScale = this.candlestickChart.timeScale();
        this.updateInterval = 20;
        this.options = options;
        this.theme = options.theme.options[options.theme.active];

    }

    priceToY (price) {
        return this.candlestickSeries.priceToCoordinate(price) || 0;
    };

    getTradeComment = (pnl, percentage = null) => {
        // Enhanced outcome determination
        const getCommentCategory = (pnl, percentage) => {
            if (pnl > 0) {
                return percentage && percentage >= 5 ? 'bigProfit' : 'profit';
            } else if (pnl < 0) {
                return percentage && percentage <= -5 ? 'bigLoss' : 'loss';
            }
            return 'breakeven';
        };
        // Get appropriate category and comments
        const category = getCommentCategory(pnl, percentage);
        const comments = this.tradeComments[category];
        // Add randomization weight based on market conditions
        const getRandomIndex = () => {
            const randomBase = Math.random();
            const intensityFactor = Math.abs(percentage || 0) / 10;
            return Math.floor((randomBase + intensityFactor) * comments.length) % comments.length;
        };
        // Select comment with weighted randomization
        let comment = comments[getRandomIndex()];
        // Add dynamic elements based on trade size
        if (percentage) {
            const profitEmojis = ['💰', '🚀', '💎', '🎯', '⭐'];
            const lossEmojis = ['💥', '⚡', '🌪', '😤', '😫'];
            
            const emojis = pnl > 0 ? profitEmojis : lossEmojis;
            const emojiCount = Math.min(Math.abs(Math.floor(percentage)), 5);
            
            if (emojiCount > 2) {
                const selectedEmojis = Array(emojiCount)
                    .fill()
                    .map(() => emojis[Math.floor(Math.random() * emojis.length)])
                    .join(' ');
                comment = `${selectedEmojis} ${comment} ${selectedEmojis}`;
            }
        }
        // Add timestamp for context
        const timeStr = new Date().toLocaleTimeString();
        comment //+= ` [${timeStr}]`;
        return comment;
    };

    timeToX (time) {
        time = this.formatTime(time);
        // 459.80632411067194 
        //console.log('formatted time:', time, typeof time, timeScale.timeToCoordinate ) 
        const xTime = this.timeScale.timeToCoordinate(time);
       // const xTime = this.timeScale.coordinateToLogical(this.timeScale.timeToCoordinate(time));
        //console.log('xTime: >>>>>>', xTime)
        return xTime || 0;
    };
 
    formatTime(time) {
        if (!time) return 0;  
        // Convert to number
        time = Number(time);
        return time;
    }

    async plotTrades(trades) {
        return new Promise((resolve) => {
            const history = trades.map((trade) => {
                // Ensure timestamps are in seconds (not milliseconds)
                const closeTimeSec = trade.closeTime > 1e10 ? Math.floor(trade.closeTime / 1000) : trade.closeTime;
                const openTimeSec = trade.openTime > 1e10 ? Math.floor(trade.openTime / 1000) : trade.openTime;
                // Create trade data object
                const td = {
                    entry: {
                        time: trade.openTime,
                        close: trade.openPrice
                    },
                    exit: {
                        time: trade.closeTime,
                        close: trade.closePrice
                    },
                    type: trade.type === 'ORDER_TYPE_BUY' ? 'long' : 'short',
                    tp: trade.takeProfit,
                    sl: trade.stopLoss,
                    profit: trade.profit,
                };
                // Log conversion results for debugging
                console.log(
                    'Formatted Time:',
                    '\nEntry Time (seconds):', td.entry.time, new Date(td.entry.time * 1000).toLocaleString(),
                    '\nExit Time (seconds):', td.exit.time, new Date(td.exit.time * 1000).toLocaleString()
                );
                return td;
            });
            // Log the resulting history for debugging
            console.log('History:', history);
            // Clear existing trades
            this.clearAllTrades();
            // Plot each trade
            history.forEach((trade, index) => {
                this.plotSingleTradeInfo(trade, index);
                //this.plotSingleTrade(trade, index);
            });
    
            resolve();
        });
    }

    plotSingleTrade(trade, index) {
        const { entry, exit, type = 'long', tp, sl, profit } = trade;
        const chartContainer = this.containerRef;
        const timeScale = this.candlestickChart.timeScale();
        this.timeScale = timeScale;
        console.log('timeScale ', timeScale )
        const priceScale = this.candlestickSeries.priceScale();
        // Create unique container
        const tradeContainer = document.createElement('div');
        tradeContainer.className = 'trade-container';
        tradeContainer.id = `trade-${index}-${entry.time}`;
        tradeContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: ${100 + index};
        `;
        chartContainer.appendChild(tradeContainer);
        // Helper functions
        // Then after calculating newEntryX and newExitX
        console.log('Chart time scale info:', {
            visibleRange: timeScale.getVisibleRange(),
            logicalRange: timeScale.getVisibleLogicalRange()
        });
        const calculateTradeInfo = (entryPrice, targetPrice) => {
            const pips = Math.abs(targetPrice - entryPrice) * 10000;
            const percentage = ((targetPrice - entryPrice) / entryPrice * 100).toFixed(2);
            return {
                pips: pips.toFixed(1),
                percentage: percentage
            };
        };

        // Calculate positions
        const entryX = this.timeToX(entry.time);
        const exitX = this.timeToX(exit.time);

        console.log('Entry X:', entryX, 'Exit X:', exitX);
        const entryY = this.priceToY(entry.close);
        const tpY = this.priceToY(tp);
        const slY = this.priceToY(sl);
        console.log('Entry Y:', entryY, 'TP Y:', tpY, 'SL Y:', slY);
        const left = Math.min(entryX, exitX);
        const width = Math.abs(exitX - entryX);
        // Calculate trade info
        const tpInfo = calculateTradeInfo(entry.close, tp);
        const slInfo = calculateTradeInfo(entry.close, sl);
        const risk = Math.abs(entry.close - sl);
        const reward = Math.abs(tp - entry.close);
        const rrr = (reward / risk).toFixed(2);
        const hIBox2 = Math.abs(this.priceToY(tp) - this.priceToY(entry.close)) +
            Math.abs(this.priceToY(entry.close) - this.priceToY(sl))

        // Create info box
        const createInfoBox = () => {
            const box = document.createElement('div');
            box.className = 'trade-info-box flex flex-col items-start justify-between space-y-0.5 ';
            box.id = `trade-info-box-${index}-${entry.time}`;
            const hIBox = Math.abs(this.priceToY(tp) - this.priceToY(entry.close)) +
                Math.abs(this.priceToY(entry.close) - this.priceToY(sl))
            // ::::::::: to track heights
            this.infoBoxUI[`trade-${index}-${entry.time}`] = []
            const margx = `${type == 'short' ? 'top:' + Math.min(tpY, slY) : 'top:' + (Math.min(tpY, slY))}px;`
            box.style.cssText = `
                position: absolute;       
                min-width: 130px;
                left: 0px;
                border-radius: 10px;
                min-height: ${hIBox}px;
                ${margx}     
            `;
            const { tpui, slui, entryui } = createInfoItem()
            if (type == 'long') {
                box.appendChild(tpui);
                box.appendChild(entryui);
                box.appendChild(slui);
            } else {
                box.appendChild(slui);
                box.appendChild(entryui);
                box.appendChild(tpui);
            }
            return box;
        };

        const createInfoItem = () => {
            const tpui = document.createElement('div');
            const slui = document.createElement('div');
            const entryui = document.createElement('div');
            tpui.className = 'trade-info-item';
            slui.className = 'trade-info-item';
            entryui.className = 'trade-info-item';
            let hPlot = 0;
            hPlot = Math.abs(this.priceToY(tp) - this.priceToY(entry.close)) +
            Math.abs(this.priceToY(entry.close) - this.priceToY(sl))
            // ::::::::save the height
            this.infoBoxUI[`trade-${index}-${entry.time}`].push({ height: hPlot })
            // #26a69a' : '#ef5350
            tpui.innerHTML = `
                <div class="trade-info-content">       
                    <div style="color:#26a69a; ">TP: ${tp.toFixed(5)} (${tpInfo.pips}p) ${ new Date(exit.time).toLocaleString()} </div>            
                </div>
            `;
            slui.innerHTML = `
                <div class="trade-info-content">       
                    <div style="color:#ef5350; ">SL: ${sl.toFixed(5)} (${slInfo.pips}p) ${ new Date(entry.time).toLocaleString()} </div>           
                </div>
            `;
            const profitEl = profit > 0 ? `<span class=" text-green-500 text-[13px] font-bold"> ${profit.toFixed(2)}  </span>` : ` <span class=" text-red-500 text-[13px]  font-bold ">${profit.toFixed()} </span>`
            entryui.innerHTML = `
                <div style="color:${this.theme.positionTextColor} " class="trade-info-content font-semibold  ">       
                    <div> ${type} #${index + 1}, Entry: ${entry.close.toFixed(5)}</div>  
                    <div >R:R ${rrr}, ${profitEl} </div>      
                </div>
            `;
            //  top:${type == 'long'?(hPlot-(hPlot)):hPlot}px;
            // border: 1px solid #e0e0e0;
            tpui.style.cssText = `
                position: relative; 
                min-width: 120px;        
                background-color: ${ this.theme.positionBackgroundColor};
                border: ${ this.theme.borderColor};
                border-radius: 6px;
                padding: 2px;
                padding-left: 4px;
                padding-right: 4px;
                font-size: 10px;
                z-index: ${102 + index};
                pointer-events: none;
                
            `;

            //     top: ${type == 'long'?hPlot:(hPlot-(hPlot+21))}px;
            slui.style.cssText = `
                position: relative;
                min-width: 120px;
                background-color: ${ this.theme.positionBackgroundColor};
                border: ${ this.theme.borderColor};
                border-radius: 6px;
                padding: 2px;
                padding-left: 4px;
                padding-right: 4px;
                font-size: 10px;
                z-index: ${102 + index};              
                pointer-events: none;      
            `;
            entryui.style.cssText = `
                position: relative;            
                min-width: 130px;
                background-color: ${ this.theme.positionBackgroundColor};
                border: ${ this.theme.borderColor};
                border-radius: 6px;
                padding: 2px;
                padding-left: 4px;
                font-size: 10px;
                z-index: ${102 + index};
                pointer-events: none;
                  
            `;
            return { tpui, slui, entryui };
        };

        // Create zones
        const createZone = (topPrice, bottomPrice, isProfit) => {
            const zone = document.createElement('div');
            const topY = this.priceToY(topPrice);
            const bottomY = this.priceToY(bottomPrice);
            // rgba(38, 166, 154, 0.2)
            const color = isProfit ? 'rgba(38, 166, 154, 0.3)' : 'rgba(239, 83, 80, 0.3)';
            const borderColor = isProfit ? 'rgba(38, 166, 154, 0.5)' : 'rgba(239, 83, 80, 0.5)';
            zone.className = `trade-zone ${isProfit ? 'profit-zone' : 'loss-zone'}`//'trade-zone';
            zone.style.cssText = `
                position: absolute;
                left: ${left}px;
                top: ${Math.min(topY, bottomY)}px;
                width: ${width}px;
                height: ${Math.abs(topY - bottomY)}px;
                background-color: ${color};
                border-left: 2px solid ${borderColor};
                border-right: 2px solid ${borderColor};
                border-top: 1px dashed ${borderColor};
                border-bottom: 1px dashed ${borderColor};
                pointer-events: none;
            `;
            return zone;
        };

        // Add zones based on trade type

        // ::::::::::: lets include profit handling
        if( profit >0 ){
            if (type === 'long') {
                tradeContainer.appendChild(createZone(tp, entry.close, true));
                tradeContainer.appendChild(createZone(entry.close, sl, false));
            } else {
                tradeContainer.appendChild(createZone(entry.close, tp, true));
                tradeContainer.appendChild(createZone(sl, entry.close, false));
            }
        }
      
        // Add info box
        tradeContainer.appendChild(createInfoBox());
        // Price markers
        const createPriceMarker = (price, color) => {
            const marker = document.createElement('div');
            marker.className = `price-marker ${type}-marker`; //'price-marker';
            marker.style.cssText = `
                position: absolute;
                left: ${left - 3}px;
                top: ${this.priceToY(price)}px;
                width: 6px;
                height: 6px;
                background-color: ${color};
                border-radius: 50%;
                transform: translateY(-50%);
                pointer-events: none;
            `;
            return marker;
        };

        // Add price markers
        tradeContainer.appendChild(createPriceMarker(entry.close, '#888'));
        tradeContainer.appendChild(createPriceMarker(tp, '#26a69a'));
        tradeContainer.appendChild(createPriceMarker(sl, '#ef5350'));

        let lastUpdateTime = 0;
        const updateInterval = this.updateInterval; // Update every 100ms
        const monitorPriceScale = () => {
            const now = performance.now();
            if (now - lastUpdateTime > updateInterval) {
                this.updateElements(entry, exit, tradeContainer, { tp, sl, type });
                lastUpdateTime = now;
            }
            requestAnimationFrame(monitorPriceScale);
        };

        monitorPriceScale(); // Start monitoring
        // Subscribe to chart updates
        this.candlestickChart.subscribeCrosshairMove(() => {
            this.updateElements(entry, exit, tradeContainer, { tp, sl, type });
        });
        timeScale.subscribeVisibleTimeRangeChange(() => {
            this.updateElements(entry, exit, tradeContainer, { tp, sl, type })
        });
        //console.log('price scale: ', priceScale, Object.entries(priceScale))
        // Handle resizing
        const resizeObserver = new ResizeObserver(() => {
            this.updateElements(entry, exit, tradeContainer, { tp, sl, type })
        });
        resizeObserver.observe(chartContainer);
        return tradeContainer;
    }

    plotSingleTradeInfo(trade, index) {
        const { entry, exit, type = 'long', tp, sl, profit } = trade;
        const chartContainer = this.containerRef;
        const timeScale = this.candlestickChart.timeScale();
        this.timeScale = timeScale;
        console.log('timeScale ', timeScale )
        const priceScale = this.candlestickSeries.priceScale();
        // Create unique container
        const tradeContainer = document.createElement('div');
        tradeContainer.className = 'trade-container';
        tradeContainer.id = `trade-${index}-${entry.time}`;
        tradeContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: ${100 + index};
        `;
        chartContainer.appendChild(tradeContainer);
        // Helper functions
        // Then after calculating newEntryX and newExitX
        console.log('Chart time scale info:', {
            visibleRange: timeScale.getVisibleRange(),
            logicalRange: timeScale.getVisibleLogicalRange()
        });
        const calculateTradeInfo = (entryPrice, targetPrice) => {
            const pips = Math.abs(targetPrice - entryPrice) * 10000;
            const percentage = ((targetPrice - entryPrice) / entryPrice * 100).toFixed(2);
            return {
                pips: pips.toFixed(1),
                percentage: percentage
            };
        };

        // Calculate positions
        const entryX = this.timeToX(entry.time);
        const exitX = this.timeToX(exit.time);

        console.log('Entry X:', entryX, 'Exit X:', exitX);
        const entryY = this.priceToY(entry.close);
        const tpY = this.priceToY(tp);
        const slY = this.priceToY(sl);
        console.log('Entry Y:', entryY, 'TP Y:', tpY, 'SL Y:', slY);
        const left = Math.min(entryX, exitX);
        const width = Math.abs(exitX - entryX);
        // Calculate trade info
        const tpInfo = calculateTradeInfo(entry.close, tp);
        const slInfo = calculateTradeInfo(entry.close, sl);
        const risk = Math.abs(entry.close - sl);
        const reward = Math.abs(tp - entry.close);
        const rrr = (reward / risk).toFixed(2);
        const hIBox2 = Math.abs(this.priceToY(tp) - this.priceToY(entry.close)) +
        Math.abs(this.priceToY(entry.close) - this.priceToY(sl))

        // Create info box
        const createInfoBox = () => {
            const box = document.createElement('div');
            box.className = 'trade-info-box flex flex-col items-start justify-between space-y-0.5 ';
            box.id = `trade-info-box-${index}-${entry.time}`;
            const hIBox = Math.abs(this.priceToY(tp) - this.priceToY(entry.close)) +
                Math.abs(this.priceToY(entry.close) - this.priceToY(sl))
            // ::::::::: to track heights
            this.infoBoxUI[`trade-${index}-${entry.time}`] = []
            const margx = `${type == 'short' ? 'top:' + Math.min(tpY, slY) : 'top:' + (Math.min(tpY, slY))}px;`
            box.style.cssText = `
                position: absolute;       
                min-width: 130px;
                left: 0px;
                border-radius: 10px;
                min-height: ${hIBox}px;
                ${margx}     
            `;
            const { tpui, slui, entryui } = createInfoItem()
            if (type == 'long') {
                box.appendChild(tpui);
                box.appendChild(entryui);
                box.appendChild(slui);
            } else {
                box.appendChild(slui);
                box.appendChild(entryui);
                box.appendChild(tpui);
            }
            return box;
        };

        const createInfoItem = () => {
            const tpui = document.createElement('div');
            const slui = document.createElement('div');
            const entryui = document.createElement('div');
            tpui.className = 'trade-info-item';
            slui.className = 'trade-info-item';
            entryui.className = 'trade-info-item';
            let hPlot = 0;
            hPlot = Math.abs(this.priceToY(tp) - this.priceToY(entry.close)) +
            Math.abs(this.priceToY(entry.close) - this.priceToY(sl))
            // ::::::::save the height
            this.infoBoxUI[`trade-${index}-${entry.time}`].push({ height: hPlot })
            // #26a69a' : '#ef5350
            tpui.innerHTML = `
                <div class="trade-info-content">       
                    <div style="color:#26a69a; ">
                   
<svg  class=" -mt-[1.2px] w-2 h-2 inline-flex" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M20.03 3.97a.75.75 0 0 1 0 1.06L6.31 18.75h9.44a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75V8.25a.75.75 0 0 1 1.5 0v9.44L18.97 3.97a.75.75 0 0 1 1.06 0Z" clip-rule="evenodd" />
</svg>

                    
                    ${ new Date(exit.time).toLocaleString()} </div>            
                </div>
            `;
            slui.innerHTML = `
                <div class="trade-info-content">       
                    <div style="color:#ef5350; ">
                     <svg class=" -mt-[1.2px] w-2 h-2 inline-flex" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M3.97 3.97a.75.75 0 0 1 1.06 0l13.72 13.72V8.25a.75.75 0 0 1 1.5 0V19.5a.75.75 0 0 1-.75.75H8.25a.75.75 0 0 1 0-1.5h9.44L3.97 5.03a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
</svg>
                    ${ new Date(entry.time).toLocaleString()} </div>           
                </div>
            `;
            const profitEl = profit > 0 ? `<span class=" text-green-500 text-[14px] font-bold"> ${profit.toFixed(2)}  </span>` : ` <span class=" text-red-500 text-[14px]  font-bold ">${profit.toFixed()} </span>`
            entryui.innerHTML = `
                <div style="color:${this.theme.positionTextColor} " class="trade-info-content font-semibold  ">       
                    <div> ${type} #${index + 1}, Entry: ${entry.close.toFixed(6)}</div>  
                    <div > ${profitEl} </div>      
                </div>
            `;
            //  top:${type == 'long'?(hPlot-(hPlot)):hPlot}px;
            // border: 1px solid #e0e0e0;
            tpui.style.cssText = `
                position: relative; 
                min-width: 120px;        
                background-color: ${ this.theme.positionBackgroundColor};
                border: 1.4px solid ${ this.theme.borderColor};
                border-radius: ${this.theme.positionRadius};
                padding: 2px;
                padding-left: 4px;
                padding-right: 4px;
                font-size: 10px;
                z-index: ${102 + index};
                pointer-events: none;
                
            `;

            //     top: ${type == 'long'?hPlot:(hPlot-(hPlot+21))}px;
            slui.style.cssText = `
                position: relative;
                min-width: 120px;
                background-color: ${ this.theme.positionBackgroundColor};
                border: 1.4px solid ${ this.theme.borderColor};
                border-radius: ${this.theme.positionRadius};
                padding: 2px;
                padding-left: 4px;
                padding-right: 4px;
                font-size: 10px;
                z-index: ${102 + index};              
                pointer-events: none;      
            `;

            const entryBg = this.options.theme.active==`dark`?`none;`:this.theme.positionBackgroundColor; 
            entryui.style.cssText = `
                position: relative;            
                min-width: 130px;
                background-color: ${ entryBg};
                border: 1.4px solid ${ this.theme.borderColor};
                border-radius: ${this.theme.positionRadius};
                padding: 2px;
                padding-left: 4px;
                font-size: 10px;
                z-index: ${102 + index};
                pointer-events: none;
                  
            `;
            return { tpui, slui, entryui };
        };

        // Create zones
        const createZone = (topPrice, bottomPrice, isProfit) => {
            const zone = document.createElement('div');
            const topY = this.priceToY(topPrice);
            const bottomY = this.priceToY(bottomPrice);
            // rgba(38, 166, 154, 0.2)
            const color = isProfit ? 'rgba(38, 166, 154, 0.3)' : 'rgba(239, 83, 80, 0.3)';
            const borderColor = isProfit ? 'rgba(38, 166, 154, 0.9)' : 'rgba(239, 83, 80, 0.9)';
            zone.className = `trade-zone ${isProfit ? 'profit-zone' : 'loss-zone'}`//'trade-zone';
            //  ${ this.options.sl > 0 ?color: `none;`};
            zone.style.cssText = `
                position: absolute;
                left: ${left}px;
                top: ${Math.min(topY, bottomY)}px;
                width: ${width}px;
                height: ${Math.abs(topY - bottomY)}px;
                background-color: ${color};
                border-left: 2px solid ${borderColor};
                border-right: 2px solid ${borderColor};
                border-top: 1px solid ${borderColor};
                border-bottom: 1px solid ${borderColor};
                pointer-events: none;
            `;
            return zone;
        };

        const createLine = (topPrice, bottomPrice, isProfit) => {
            const zone = document.createElement('div');
            const topY = this.priceToY(topPrice);
            const bottomY = this.priceToY(bottomPrice);
            // rgba(38, 166, 154, 0.2)
            const color = isProfit ? 'rgba(38, 166, 154, 0.3)' : 'rgba(239, 83, 80, 0.3)';
            const borderColor = isProfit ? 'rgba(38, 166, 154, 0.9)' : 'rgba(239, 83, 80, 0.9)';
            zone.className = `trade-line ${isProfit ? 'profit-zone' : 'loss-zone'}`//'trade-zone';
            // background-color: ${color};
            // border-top: 2px solid ${borderColor};
            zone.style.cssText = `
                position: absolute;
                left: ${left}px;
                top: ${Math.min(topY, bottomY)}px;
                width: ${width}px;
                height: ${Math.abs(topY - bottomY)}px;
                border-top: 2px solid ${borderColor};
                border-left: 2px solid ${borderColor};
                border-right: 2px solid ${borderColor};
                border-bottom: 2px solid ${borderColor};
                pointer-events: none;
            `;
            return zone;
        };

        // Add zones based on trade type
        // ::::::::::: lets include profit handling
        //if( profit >0 ){
            if (type === 'long') {
                tradeContainer.appendChild(createZone(tp, entry.close, true));
                //if(this.options.sl > 0){
                    tradeContainer.appendChild(createZone(entry.close, sl, false));
                //}
            } else {
                tradeContainer.appendChild(createZone(entry.close, tp, true));
               // if(this.options.sl > 0){
                    tradeContainer.appendChild(createZone(sl, entry.close, false));
               // }
            }
        //}
      
        // :::::::::: drawing lines
        /*
        if( profit <0 ){
            if (type === 'long') {
               tradeContainer.appendChild(createLine(tp, entry.close, true));
                tradeContainer.appendChild(createLine(entry.close, sl, false));
            } else {
                tradeContainer.appendChild(createLine(entry.close, tp, true));
                tradeContainer.appendChild(createLine(sl, entry.close, false));
            }
        }

        */
      

        // Add info box
        tradeContainer.appendChild(createInfoBox());
        // Price markers
        const createPriceMarker = (price, color) => {
            const marker = document.createElement('div');
            marker.className = `price-marker ${type}-marker`; //'price-marker';
            marker.style.cssText = `
                position: absolute;
                left: ${left - 3}px;
                top: ${this.priceToY(price)}px;
                width: 6px;
                height: 6px;
                background-color: ${color};
                border-radius: 50%;
                transform: translateY(-50%);
                pointer-events: none;
            `;
            return marker;
        };
    
        // Add price markers
        if( profit >0 ){
            tradeContainer.appendChild(createPriceMarker(entry.close, '#888'));
            tradeContainer.appendChild(createPriceMarker(tp, '#26a69a'));
            if(this.options.sl > 0){
                tradeContainer.appendChild(createPriceMarker(sl, '#ef5350'));
            }
        
        }
      
        let lastUpdateTime = 0;
        const updateInterval = this.updateInterval; // Update every 100ms
        const monitorPriceScale = () => {
            const now = performance.now();
            if (now - lastUpdateTime > updateInterval) {
                this.updateElements(entry, exit, tradeContainer, { tp, sl, type });
                lastUpdateTime = now;
            }
            requestAnimationFrame(monitorPriceScale);
        };

        monitorPriceScale(); // Start monitoring
        // Subscribe to chart updates
        this.candlestickChart.subscribeCrosshairMove(() => {
            this.updateElements(entry, exit, tradeContainer, { tp, sl, type });
        });
        timeScale.subscribeVisibleTimeRangeChange(() => {
            this.updateElements(entry, exit, tradeContainer, { tp, sl, type })
        });
        //console.log('price scale: ', priceScale, Object.entries(priceScale))
        // Handle resizing
        const resizeObserver = new ResizeObserver(() => {
            this.updateElements(entry, exit, tradeContainer, { tp, sl, type })
        });
        resizeObserver.observe(chartContainer);
        return tradeContainer;
    }


    updateZones(zones, type, newLeft, newWidth, newTpY, newEntryY, newSlY ){
        zones.forEach(zone => {
            zone.style.left = `${newLeft}px`;
            zone.style.width = `${newWidth}px`;
            // ::::::::: handle correct drawing of zones
            if (type === 'long') {
                if (zone.classList.contains('profit-zone')) {
                    zone.style.top = `${Math.min(newTpY, newEntryY)}px`;
                    zone.style.height = `${Math.abs(newTpY - newEntryY)}px`;
                } else {
                    zone.style.top = `${Math.min(newEntryY, newSlY)}px`;
                    zone.style.height = `${Math.abs(newEntryY - newSlY)}px`;
                }
            } else {
                if (zone.classList.contains('profit-zone')) {
                    zone.style.top = `${Math.min(newEntryY, newTpY)}px`;
                    zone.style.height = `${Math.abs(newEntryY - newTpY)}px`;
                } else {
                    zone.style.top = `${Math.min(newSlY, newEntryY)}px`;
                    zone.style.height = `${Math.abs(newSlY - newEntryY)}px`;
                }
            }
        });  
    }

    updateLines(lines, type, newLeft, newWidth, newTpY, newEntryY, newSlY){
        lines.forEach(zone => {
            zone.style.left = `${newLeft}px`;
            zone.style.width = `${newWidth}px`;
            // ::::::::: handle correct drawing of zones
            if (type === 'long') {
                if (zone.classList.contains('profit-zone')) {
                    zone.style.top = `${Math.min(newTpY, newEntryY)}px`;
                    zone.style.height = `${Math.abs(newTpY - newEntryY)}px`;
                } else {
                    zone.style.top = `${Math.min(newEntryY, newSlY)}px`;
                    zone.style.height = `${Math.abs(newEntryY - newSlY)}px`;
                }
            } else {
                if (zone.classList.contains('profit-zone')) {
                    zone.style.top = `${Math.min(newEntryY, newTpY)}px`;
                    zone.style.height = `${Math.abs(newEntryY - newTpY)}px`;
                } else {
                    zone.style.top = `${Math.min(newSlY, newEntryY)}px`;
                    zone.style.height = `${Math.abs(newSlY - newEntryY)}px`;
                }
            }
        });
    }

    updateElements(entry, exit, tradeContainer, options) {
        //console.log('updating elements')
        const { tp, sl, type } = options;
        /*
        const entryExitLine = container.querySelector('.entry-exit-line path');
        if (entryExitLine) {
            const entryX = this.timeToX(entry.time);
            const exitX = this.timeToX(exit.time);
            const entryY = this.priceToY(entry.close);
            const exitY = this.priceToY(exit.close);
    
            entryExitLine.setAttribute('d', `M ${entryX} ${entryY} L ${exitX} ${exitY}`);
        }
        */

        const timeScale = this.candlestickChart.timeScale();
        const newEntryX = this.timeToX(entry.time);
        const newExitX = this.timeToX(exit.time);
        const newLeft = Math.min(newEntryX, newExitX);
        const newWidth = Math.abs(newExitX - newEntryX);
        // Add new price coordinates calculation
        const newEntryY = this.priceToY(entry.close);
        const newTpY = this.priceToY(tp);
        const newSlY = this.priceToY(sl);
        const newHPlot = Math.abs(newTpY - newEntryY) + Math.abs(newEntryY - newSlY);
        const zones = tradeContainer.querySelectorAll('.trade-zone');
        const lines = tradeContainer.querySelectorAll('.trade-line');

        this.updateZones(zones, type, newLeft, newWidth, newTpY, newEntryY, newSlY)
        this.updateLines(lines, type, newLeft, newWidth, newTpY, newEntryY, newSlY)
    



        // Calculate height plot for info boxes
        const hPlot = Math.abs(newTpY - newEntryY) + Math.abs(newEntryY - newSlY);
        const oldHeight = this.infoBoxUI[tradeContainer.id][0].height;
        const infoBox = tradeContainer.querySelector('.trade-info-box');
        if (infoBox) {
            infoBox.style.left = `${newLeft + 15}px`;
            infoBox.style.top = `${Math.min(newTpY, newSlY)}px`;
            infoBox.style.minHeight = `${hPlot}px`;
        }
        this.infoBoxUI[tradeContainer.id][0].height = newHPlot;
        const markers = tradeContainer.querySelectorAll('.price-marker');
        markers.forEach((marker, index) => {
            marker.style.left = `${newLeft - 3}px`;
            // Update vertical position based on marker index
            switch (index) {
                case 0: // Entry marker
                    marker.style.top = `${newEntryY}px`;
                    break;
                case 1: // TP marker
                    marker.style.top = `${newTpY}px`;
                    break;
                case 2: // SL marker
                    marker.style.top = `${newSlY}px`;
                    break;
            }
        });
    }

    clearAllTrades() {
        const chartContainer = this.containerRef;
        const existingTrades = chartContainer.querySelectorAll('.trade-container');
        if (existingTrades) {
            existingTrades.forEach(trade => trade.remove());
        }
    }

}
export default TradeArea;