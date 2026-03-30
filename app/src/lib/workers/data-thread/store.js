
import { DB } from './idb.utils'
const idatabase = new DB();
// Update database operations to use connection pool
const saveCodeToIndexedDB = async (code) => {
  return new Promise( async (resolve, reject) => {
    await idatabase.set('drafts', 'code', code)
    resolve();
  });
}

const getCodeFromIndexedDB = async () => {
  return new Promise((resolve, reject) => {
    idatabase.get('drafts', 'code').then(code => {
      resolve(code || null);
    }).catch(reject);
  })
}

// clear records
const clearAlgos = async () => {
  console.log('clearing algos:')
  return new Promise((resolve, reject) => {
    idatabase.clear('algos').then(() => {
      resolve();
    }).catch(reject);
  })
}


// save algo
const saveAlgoToIndexedDB = async (algo) => {
  console.log('saving algo:', algo.id)
  return new Promise((resolve, reject) => {
    idatabase.set('algos', algo.id, algo).then(() => {
      resolve();
    }).catch(reject);
  })
}

// get algo
const getAlgoFromIndexedDB = async (algoId) => {
  return new Promise((resolve, reject) => {
    idatabase.get('algos', algoId).then(algo => {
      resolve(algo || null);
    }).catch(reject);
  })
}

// get all algos
const getAllAlgosFromIndexedDB = async () => {
  return new Promise((resolve, reject) => {
    idatabase.getAll('algos').then(algos => {
      resolve(algos || []);
    }).catch(reject);
  })
}

// delete algo
const deleteAlgoFromIndexedDB = async (algoId) => {
  return new Promise((resolve, reject) => {
    idatabase.delete('algos', algoId).then(() => {
      resolve();
    }).catch(reject);
  })
}

// Optimize batch saves
const saveAlgosToIndexedDB = async (algos) => {
  // Use idatabase.set for each algo, batching with Promise.all for efficiency
  const CHUNK_SIZE = 100;
  let processed = 0;

  function processChunk(chunk) {
    return Promise.all(chunk.map(async (algo) => {
      const backtests = algo.backtests.map(backtest => ({
        ...backtest,
        statement: typeof backtest.statement === 'string' ?
          JSON.parse(backtest.statement) : backtest.statement,
        config: typeof backtest.config === 'string' ?
          JSON.parse(backtest.config) : backtest.config,
      }));

      algo.backtests = backtests;
      algo.backtestList = backtests.map((backtest, index) => ({
        statement: {
          id: index + 1,
          type: "Backtest",
          date: '2024-01-15T10:30:00',
          version_number: 1,
          strategy_id: 101,
          roi: ((backtest.statement.finalBalance - backtest.statement.initialBalance) / backtest.statement.initialBalance * 100).toFixed(2),
          maxDD: backtest.statement.maxDrawdown ? backtest.statement.maxDrawdown.toFixed(2) : 0,
          symbol: backtest.config.symbol,
          timeframe: backtest.config.timeframe,
          margin: 20,
          startDate: backtest.start_date,
          endDate: backtest.end_date,
          createdAt: backtest.createdAt,
          annualROI: 15.2,
          tim: 65,
          winRatio: backtest.statement.winRate ? backtest.statement.winRate.toFixed(2) : 0,
          balance: backtest.statement.finalBalance ? backtest.statement.finalBalance.toLocaleString() : backtest.statement.balance,
        }
      }));

      return idatabase.set('algos', algo.id, algo);
    }));
  }

  return new Promise(async (resolve, reject) => {
    try {
      while (processed < algos.length) {
        const chunk = algos.slice(processed, processed + CHUNK_SIZE);
        await processChunk(chunk);
        processed += chunk.length;
      }
      resolve();
    } catch (err) {
      reject(err);
    }
  });
}

// update algo
const updateAlgoInIndexedDB = async (algoId, updates) => {
  console.log('updating algo:', algoId)
  return new Promise(async (resolve, reject) => {
    try {
      const existingAlgo = await idatabase.get('algos', algoId);
      if (!existingAlgo) {
        reject(new Error(`Algo with id ${algoId} not found`));
        return;
      }
      const updatedAlgo = {
        ...existingAlgo,
        ...updates,
        id: algoId // Ensure ID doesn't change
      };
      await idatabase.set('algos', algoId, updatedAlgo);
      resolve(updatedAlgo);
    } catch (err) {
      reject(err);
    }
  });
}

export {
  saveCodeToIndexedDB,
  getCodeFromIndexedDB,
  saveAlgoToIndexedDB,
  getAlgoFromIndexedDB,
  getAllAlgosFromIndexedDB,
  deleteAlgoFromIndexedDB,
  saveAlgosToIndexedDB,
  updateAlgoInIndexedDB,
  clearAlgos,
}