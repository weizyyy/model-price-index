window.OPEN_MODEL_DATA = {
  "weekThrough": "2026-12-30",
  "pricingDate": "2026-12-31",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1214",
      "name": "DeepSeek V4.1 Flash 1214",
      "rank": 1,
      "volume": "125T",
      "endpoints": [
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            0.028,
            0.018,
            0.15
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7dcea877-6582-4788-b7ce-e366f7160407",
          "cacheHitRate": 0.8433689812875454,
          "streamCancellation": false,
          "throughput": {
            "p50": 129,
            "p75": 95,
            "p90": 65,
            "p95": 50,
            "p99": 32
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu",
          "tier": null,
          "rates": [
            0.03,
            0.0006,
            0.12
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "8fca7b77-96b1-4123-9910-376c76bdcbbd",
          "cacheHitRate": 0.9579761814135762,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 91,
            "p90": 58.1,
            "p95": 42,
            "p99": 21
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.035,
            0.001,
            0.22
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "9b426701-6ac7-4fb1-9328-3c1a3f0d462f",
          "cacheHitRate": 0.9390105766737048,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 78,
            "p90": 63,
            "p95": 53,
            "p99": 39
          }
        },
        {
          "provider": "DekaLLM",
          "tag": "dekallm",
          "tier": null,
          "rates": [
            0.036,
            0.005,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d38dff45-5472-4583-ad20-36975a96cbdd",
          "cacheHitRate": 0.8726802442508065,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 90,
            "p90": 61,
            "p95": 43,
            "p99": 17
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.036,
            0.01,
            0.35
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "762221f2-f237-4466-adc7-f14272e5207d",
          "cacheHitRate": 0.9336592264954369,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 102,
            "p90": 77,
            "p95": 62,
            "p99": 35
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot/flex",
          "tier": "flex",
          "rates": [
            0.0375,
            0,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "50d79641-4b68-4a36-a705-0253671dfc97",
          "cacheHitRate": 0.9544361055198107,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 93,
            "p90": 62,
            "p95": 50,
            "p99": 26
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp4",
          "tier": null,
          "rates": [
            0.05,
            0.003,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "00465b13-99bf-4321-864e-fc33ea508d38",
          "cacheHitRate": 0.9345498679778906,
          "streamCancellation": false,
          "throughput": {
            "p50": 158,
            "p75": 118,
            "p90": 77,
            "p95": 60,
            "p99": 39
          }
        },
        {
          "provider": "Tenstorrent",
          "tag": "tenstorrent/fp8",
          "tier": null,
          "rates": [
            0.05,
            0.005,
            0.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "2f8fff3a-a7c8-4a66-8189-98984f89e8b1",
          "cacheHitRate": 0.9320052112452025,
          "streamCancellation": false,
          "throughput": {
            "p50": 245,
            "p75": 180,
            "p90": 124,
            "p95": 98,
            "p99": 57
          }
        },
        {
          "provider": "Pareto Inference",
          "tag": "pareto-inference/fp8",
          "tier": null,
          "rates": [
            0.0549,
            0.001098,
            0.2196
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "74cc720b-8b76-4502-8029-1089e5dc9588",
          "cacheHitRate": 0.9473112883160023,
          "streamCancellation": false,
          "throughput": {
            "p50": 132,
            "p75": 98,
            "p90": 69,
            "p95": 57,
            "p99": 40
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            0.066,
            0.0065,
            0.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "b4f0c072-91d5-403d-9d93-55d83da1375f",
          "cacheHitRate": 0.9051160953366655,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 103,
            "p90": 75,
            "p95": 60,
            "p99": 33
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            0.0684,
            0.00171,
            0.228
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "247a189b-6a80-404c-aa53-ba6ead31484d",
          "cacheHitRate": 0.9371094765567831,
          "streamCancellation": true,
          "throughput": {
            "p50": 212,
            "p75": 152,
            "p90": 106,
            "p95": 84,
            "p99": 46
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.0684,
            0.00171,
            0.228
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fd8babcc-adbd-4594-b640-d34ef271c560",
          "cacheHitRate": 0.9402546519605168,
          "streamCancellation": true,
          "throughput": {
            "p50": 205,
            "p75": 137,
            "p90": 92,
            "p95": 68,
            "p99": 27
          }
        },
        {
          "provider": "Hyperbolic",
          "tag": "hyperbolic/fp4",
          "tier": null,
          "rates": [
            0.069878,
            0.001398,
            0.27951
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "9775e509-becc-4db2-8a84-4a3f31e7a043",
          "cacheHitRate": 0.9210911540758919,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 119,
            "p90": 85,
            "p95": 68,
            "p99": 49
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "af2a2903-ee1a-44c5-9130-f3c69b05efa1",
          "cacheHitRate": 0.9173687211101709,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 67,
            "p90": 48,
            "p95": 32,
            "p99": 13
          }
        },
        {
          "provider": "Together",
          "tag": "together/spot",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "af95cb8e-0b56-46b8-b078-85751ea25285",
          "cacheHitRate": 0.9537154645980721,
          "streamCancellation": true,
          "throughput": {
            "p50": 255,
            "p75": 196,
            "p90": 146,
            "p95": 118,
            "p99": 58.91
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1575afe0-2015-4ee3-abf7-457a9961e24f",
          "cacheHitRate": 0,
          "streamCancellation": true
        },
        {
          "provider": "StepFun",
          "tag": "stepfun/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "0a268e1a-9ce8-431a-9dde-1417762c817b",
          "cacheHitRate": 0.9731309553581472,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 149,
            "p90": 100,
            "p95": 76,
            "p99": 37
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4146e589-3ae4-4c92-bd86-f888117439b5",
          "cacheHitRate": 0.9525324161108125,
          "streamCancellation": true,
          "throughput": {
            "p50": 172,
            "p75": 134,
            "p90": 100.1,
            "p95": 82,
            "p99": 50.91
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/flex",
          "tier": "flex",
          "rates": [
            0.075,
            0,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "76380213-0554-4cdb-9bba-7b30bcaae4d8",
          "cacheHitRate": 0.9457604833278863,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 70,
            "p90": 42,
            "p95": 28,
            "p99": 9.91
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8/us",
          "tier": null,
          "rates": [
            0.08,
            0.0024,
            0.38
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "7d82b299-2819-4019-a876-3e859dbaa460",
          "cacheHitRate": 0.9148111186016169,
          "streamCancellation": false,
          "throughput": {
            "p50": 190,
            "p75": 127,
            "p90": 93,
            "p95": 80,
            "p99": 52
          }
        },
        {
          "provider": "Nex AGI",
          "tag": "nex-agi",
          "tier": null,
          "rates": [
            0.0825,
            0.00165,
            0.33
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "070a0e47-9961-49af-983b-86e11b990238",
          "cacheHitRate": 0.8664498298652316,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 111,
            "p90": 72,
            "p95": 57,
            "p99": 35.85
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/us",
          "tier": null,
          "rates": [
            0.09,
            0.00492,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "65550b26-4ef3-48a7-80e0-26796399b134",
          "cacheHitRate": 0.9341648437230768,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 132,
            "p90": 99,
            "p95": 82,
            "p99": 56.91
          }
        },
        {
          "provider": "Alchemy",
          "tag": "alchemy/fp8",
          "tier": null,
          "rates": [
            0.09,
            0.0018,
            0.36
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "1902ee9a-9411-4dd4-9377-db180da5e51d",
          "cacheHitRate": 0.9282223133762212,
          "streamCancellation": false,
          "throughput": {
            "p50": 236,
            "p75": 192,
            "p90": 146,
            "p95": 119,
            "p99": 71
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us/spot",
          "tier": null,
          "rates": [
            0.09375,
            0.001875,
            0.375
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "18b700a1-37f6-4858-9ce7-a6f4d51156f4",
          "cacheHitRate": 0.9584724355527471,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 134,
            "p90": 88,
            "p95": 65,
            "p99": 33
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.098,
            0.0029,
            0.294
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "2f90d0d9-92dc-483a-ac6d-2018a9c5971e",
          "cacheHitRate": 0.9432094928154777,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 125,
            "p90": 94,
            "p95": 81,
            "p99": 55
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.0025,
            0.375
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "43a18934-25c3-42e3-9cd1-2a3b957307f4",
          "cacheHitRate": 0.9518534639922408,
          "streamCancellation": true,
          "throughput": {
            "p50": 191.5,
            "p75": 139,
            "p90": 101,
            "p95": 80,
            "p99": 46.91
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp8/us",
          "tier": null,
          "rates": [
            0.1,
            0.002,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "bbe435ea-163f-4535-99cf-7edcc0814910",
          "cacheHitRate": 0.9463086074622308,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 85,
            "p90": 59,
            "p95": 46,
            "p99": 23
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.1,
            0.003,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "0872ef14-12c1-4424-a282-b425f2ae7b5e",
          "cacheHitRate": 0.8883704958015975,
          "streamCancellation": true,
          "throughput": {
            "p50": 217,
            "p75": 140,
            "p90": 82.1,
            "p95": 55,
            "p99": 19.91
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.003,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "eb98ecca-fa07-4ae9-b3c0-30b6970b2d4a",
          "cacheHitRate": 0.9210474295791897,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 95,
            "p90": 73,
            "p95": 65,
            "p99": 46
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.002,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "282d505c-339b-4cb7-a395-b69903911f82",
          "cacheHitRate": 0.9350637732630945,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 80,
            "p90": 51,
            "p95": 42,
            "p99": 26
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.003,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f0043dd7-7ff9-409f-9cb6-81f8599f5558",
          "cacheHitRate": 0.9387640087394368,
          "streamCancellation": false,
          "throughput": {
            "p50": 134,
            "p75": 101,
            "p90": 68,
            "p95": 51,
            "p99": 30
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.004,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "cb59c060-29e4-479a-8b55-a06dceeb64f2",
          "cacheHitRate": 0.5872433014612711,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 88.25,
            "p90": 61.2,
            "p95": 51.65,
            "p99": 41.3
          }
        },
        {
          "provider": "Perplexity",
          "tag": "perplexity",
          "tier": null,
          "rates": [
            0.105,
            0.0021,
            0.42
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "88b8715e-671e-4a91-b444-bdab45894ca7",
          "cacheHitRate": 0.9144636001859892,
          "streamCancellation": false,
          "throughput": {
            "p50": 226,
            "p75": 168,
            "p90": 128,
            "p95": 105,
            "p99": 61
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
          "tier": null,
          "rates": [
            0.105,
            0.0021,
            0.42
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "410e1712-82d0-413b-999d-6424794ca4fb",
          "cacheHitRate": 0.9720086995339152,
          "streamCancellation": false,
          "throughput": {
            "p50": 165,
            "p75": 123,
            "p90": 86,
            "p95": 64,
            "p99": 30
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream",
          "tier": null,
          "rates": [
            0.11,
            0.01,
            0.1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "5d7134a4-93a1-4fcc-a47d-fb2b6672b14d",
          "cacheHitRate": 0.9205297721176178,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 93,
            "p90": 74,
            "p95": 65,
            "p99": 37
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.1125,
            0.005625,
            0.45
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1b4846eb-008b-4eeb-b73f-de162cbd3045",
          "cacheHitRate": 0.878503408620641,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 79,
            "p90": 54,
            "p95": 43,
            "p99": 28
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.12,
            0.012,
            0.12
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4da5303c-fd8d-49a2-a213-bd03563bf5a5",
          "cacheHitRate": 0.937763149205901,
          "streamCancellation": false,
          "throughput": {
            "p50": 167,
            "p75": 113,
            "p90": 87,
            "p95": 75,
            "p99": 44
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.12,
            0.0024,
            0.48
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6751d23a-01e2-432a-be63-2704bc08012b",
          "cacheHitRate": 0.9246499694299902,
          "streamCancellation": true,
          "throughput": {
            "p50": 103.5,
            "p75": 72.75,
            "p90": 46.9,
            "p95": 33.95,
            "p99": 20.76
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            0.12,
            0.0024,
            0.48
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c1d7d0b1-ce11-4fa0-9aa1-c764a9b1c253",
          "cacheHitRate": 0.9156397361430326,
          "streamCancellation": false,
          "throughput": {
            "p50": 173,
            "p75": 106,
            "p90": 73,
            "p95": 58,
            "p99": 31
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect",
          "tier": null,
          "rates": [
            0.12,
            0.0024,
            0.48
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "cd8e9745-4c4b-489b-a02b-d051f9edfb71",
          "cacheHitRate": 0.890086075662639,
          "streamCancellation": false,
          "throughput": {
            "p50": 232,
            "p75": 165,
            "p90": 121,
            "p95": 87,
            "p99": 46
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            0.125,
            0.0025,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e33df3b6-a081-45d8-bbe4-c05c7cbad41f",
          "cacheHitRate": 0.9195827068165228,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 79,
            "p90": 65,
            "p95": 58,
            "p99": 44
          }
        },
        {
          "provider": "Anyscale",
          "tag": "anyscale",
          "tier": null,
          "rates": [
            0.135,
            0.0027,
            0.3168
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c21d5ca7-20b4-45e0-8ee3-d15c02fe1de4",
          "cacheHitRate": 0.941358460676267,
          "streamCancellation": false,
          "throughput": {
            "p50": 196,
            "p75": 130,
            "p90": 90,
            "p95": 77,
            "p99": 48
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8/us",
          "tier": null,
          "rates": [
            0.147,
            0.007,
            0.161
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1113c015-024c-494b-b9ae-1a0733e93edc",
          "cacheHitRate": 0.9492024891518441,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 117,
            "p90": 75,
            "p95": 58,
            "p99": 33
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.147,
            0.007,
            0.161
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "d033dd49-d7a4-4bba-abb7-ba47cc77da18",
          "cacheHitRate": 0.9216239375319716,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 115,
            "p90": 77,
            "p95": 59,
            "p99": 38.91
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.0038,
            0.12
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "22a1dad1-e746-4418-b31b-e883ee8e60c2",
          "cacheHitRate": 0.9478562425117645,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 99,
            "p90": 75,
            "p95": 62,
            "p99": 40
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "8ccfafa3-9d9f-451e-95dc-a6c64ff82735",
          "cacheHitRate": 0.9610181074520284,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 96,
            "p90": 53,
            "p95": 17,
            "p99": 8
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c119227c-f4a8-4cab-9c04-5cd99ec3be30",
          "cacheHitRate": 0.9486443429384982,
          "streamCancellation": true,
          "throughput": {
            "p50": 235.5,
            "p75": 189,
            "p90": 135,
            "p95": 102,
            "p99": 46
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "0d8899cc-457f-4e40-b647-431f0b49e94d",
          "cacheHitRate": 0.9511869550957948,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 104,
            "p90": 64,
            "p95": 39,
            "p99": 13.91
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.16,
            0.01,
            0.08
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "725f32d8-566a-49fb-90d1-549e6f6205af",
          "cacheHitRate": 0.9598925377275453,
          "streamCancellation": true,
          "throughput": {
            "p50": 211,
            "p75": 167,
            "p90": 128,
            "p95": 105,
            "p99": 64.91
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8/eu",
          "tier": null,
          "rates": [
            0.18,
            0.0036,
            0.72
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "bfe31d13-b58f-4824-bfec-b2afdffd1309",
          "cacheHitRate": 0.9384939230561808,
          "streamCancellation": false,
          "throughput": {
            "p50": 185,
            "p75": 131,
            "p90": 86,
            "p95": 58,
            "p99": 21
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us",
          "tier": null,
          "rates": [
            0.1875,
            0.00375,
            0.75
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d0da2b93-e4fc-4c76-9190-14e19223a05f",
          "cacheHitRate": 0.9522512066784051,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 146,
            "p90": 98,
            "p95": 68,
            "p99": 31
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli",
          "tier": null,
          "rates": [
            0.2,
            0.004,
            0.8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a7701d94-fbb3-41fc-b12a-78f816860802",
          "cacheHitRate": 0.9131358249540845,
          "streamCancellation": true,
          "throughput": {
            "p50": 333,
            "p75": 228,
            "p90": 151,
            "p95": 121,
            "p99": 71
          }
        },
        {
          "provider": "Confidential AI",
          "tag": "confidential-ai/fp8",
          "tier": null,
          "rates": [
            0.21,
            0.0021,
            1.1
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "315e07b2-e8ed-4bad-8307-9d6c8af033e7",
          "cacheHitRate": 0.12686477896067944,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 56,
            "p90": 35,
            "p95": 27,
            "p99": 16
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp8",
          "tier": null,
          "rates": [
            0.2117,
            0.00511,
            0.876
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "921b04bd-57d8-4ea5-a4f4-ebce959b19b8",
          "cacheHitRate": 0.9288025812395948,
          "streamCancellation": true,
          "throughput": {
            "p50": 382,
            "p75": 232,
            "p90": 144,
            "p95": 105,
            "p99": 46
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.24,
            0.0048,
            0.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "6c29e548-b788-484b-abef-497900cdd730",
          "cacheHitRate": 0.923479504977551,
          "streamCancellation": true,
          "throughput": {
            "p50": 196,
            "p75": 138.25,
            "p90": 103.5,
            "p95": 64.25,
            "p99": 26.35
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/fast",
          "tier": "priority",
          "rates": [
            0.25,
            0.005,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "4420ea09-577b-4768-b873-56b5a9680e75",
          "cacheHitRate": 0.95740042090088,
          "streamCancellation": true,
          "throughput": {
            "p50": 409,
            "p75": 265,
            "p90": 177,
            "p95": 136.55,
            "p99": 66
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f9e2da6d-aac1-43ab-b646-32c8b11b042f",
          "cacheHitRate": 0.9499647673644585,
          "streamCancellation": true,
          "throughput": {
            "p50": 265,
            "p75": 203,
            "p90": 143,
            "p95": 114,
            "p99": 66.88
          }
        },
        {
          "provider": "DeepSeek",
          "tag": "deepseek",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "e7ede340-9e3d-4cc4-a34f-ef157733eb04",
          "cacheHitRate": 0.930106581202637,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 105,
            "p90": 79,
            "p95": 65,
            "p99": 45.91
          },
          "schedule": [
            {
              "rates": [
                0.15,
                0.003,
                0.6
              ],
              "utc_days": [
                "saturday",
                "sunday"
              ]
            },
            {
              "rates": [
                0.15,
                0.003,
                0.6
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 0,
              "utc_end": 100
            },
            {
              "rates": [
                0.3,
                0.006,
                1.2
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 100,
              "utc_end": 400
            },
            {
              "rates": [
                0.15,
                0.003,
                0.6
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 400,
              "utc_end": 600
            },
            {
              "rates": [
                0.3,
                0.006,
                1.2
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 600,
              "utc_end": 1000
            },
            {
              "rates": [
                0.15,
                0.003,
                0.6
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 1000,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us",
          "tier": null,
          "rates": [
            0.325,
            0.0065,
            1.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e50df71f-ef5d-4d90-b73c-a0d9795ee6f4",
          "cacheHitRate": 0.8440009521536855,
          "streamCancellation": true,
          "throughput": {
            "p50": 203,
            "p75": 160,
            "p90": 113.8,
            "p95": 93.9,
            "p99": 49.54
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten",
          "tier": null,
          "rates": [
            0.325,
            0.0065,
            1.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2ef6dca1-9533-4b80-b30d-9f438cea7181",
          "cacheHitRate": 0.8202681098934382,
          "streamCancellation": true,
          "throughput": {
            "p50": 212,
            "p75": 176.5,
            "p90": 134.1,
            "p95": 111.55,
            "p99": 69
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.33,
            0.0066,
            1.32
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "f8d12c49-75fc-46a2-b80e-36f9eaa819d1",
          "cacheHitRate": 0.9767076954081845,
          "streamCancellation": false,
          "throughput": {
            "p50": 148,
            "p75": 104,
            "p90": 68,
            "p95": 55.1,
            "p99": 35
          },
          "schedule": [
            {
              "rates": [
                0.165,
                0.0033,
                0.66
              ],
              "utc_days": [
                "saturday",
                "sunday"
              ]
            },
            {
              "rates": [
                0.165,
                0.0033,
                0.66
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 0,
              "utc_end": 100
            },
            {
              "rates": [
                0.33,
                0.0066,
                1.32
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 100,
              "utc_end": 400
            },
            {
              "rates": [
                0.165,
                0.0033,
                0.66
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 400,
              "utc_end": 600
            },
            {
              "rates": [
                0.33,
                0.0066,
                1.32
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 600,
              "utc_end": 1000
            },
            {
              "rates": [
                0.165,
                0.0033,
                0.66
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 1000,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/ultrafast",
          "tier": "ultrafast",
          "rates": [
            0.375,
            0.0075,
            1.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "144d9640-07bb-4a38-906f-69811e1887d1",
          "cacheHitRate": 0.8997983857807051,
          "streamCancellation": true,
          "throughput": {
            "p50": 472,
            "p75": 268,
            "p90": 156,
            "p95": 114,
            "p99": 55
          }
        },
        {
          "provider": "Together",
          "tag": "together/fast",
          "tier": "priority",
          "rates": [
            0.48,
            0.0096,
            1.92
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "046f68f3-f6f5-4770-b974-2dc5b6e382b3",
          "cacheHitRate": 0.9813443537949568,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 64,
            "p90": 39,
            "p95": 27,
            "p99": 14.27
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            0.5,
            0.01,
            2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d504d8cd-f00a-46f2-9587-ee08492d9ad8",
          "cacheHitRate": 0.9235707741624726,
          "streamCancellation": true,
          "throughput": {
            "p50": 480,
            "p75": 304,
            "p90": 170.3,
            "p95": 125,
            "p99": 74.86
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fast",
          "tier": "priority",
          "rates": [
            0.585,
            0.045,
            2.365
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "46e74080-b6be-42b7-bf87-e93311510a6e",
          "cacheHitRate": 0.9037672973664266,
          "streamCancellation": true,
          "throughput": {
            "p50": 484,
            "p75": 350,
            "p90": 244.1,
            "p95": 189,
            "p99": 124
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us/fast",
          "tier": "priority",
          "rates": [
            0.588,
            0.053,
            2.315
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3d912098-49d9-49d8-8ba5-d065ad497daa",
          "cacheHitRate": 0.9141577113122792,
          "streamCancellation": true,
          "throughput": {
            "p50": 459,
            "p75": 367,
            "p90": 266,
            "p95": 203.9,
            "p99": 104.18
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fast",
          "tier": "priority",
          "rates": [
            0.588,
            0.053,
            2.315
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a4496c43-54a0-4bb2-bfb4-a0d7541078d8",
          "cacheHitRate": 0.9266248972172222,
          "streamCancellation": true,
          "throughput": {
            "p50": 374,
            "p75": 276,
            "p90": 207,
            "p95": 167.9,
            "p99": 103.9
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/us/fast",
          "tier": "priority",
          "rates": [
            0.65,
            0.028,
            2.45
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "7d065d8d-f0eb-48f8-9af1-b9d0847edf63",
          "cacheHitRate": 0.8833976840927401,
          "streamCancellation": true,
          "throughput": {
            "p50": 552,
            "p75": 347,
            "p90": 222,
            "p95": 171,
            "p99": 67.91
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            0.65,
            0.0065,
            3.35
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "4d74c4c7-00ed-419a-aea7-0f9d7ce6ab21",
          "cacheHitRate": 0.6066324304821343,
          "streamCancellation": true,
          "throughput": {
            "p50": 74.5,
            "p75": 42.25,
            "p90": 36,
            "p95": 31.1,
            "p99": 27.61
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/us/fast",
          "tier": "priority",
          "rates": [
            0.7,
            0.028,
            2.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a9693b17-f1d2-4d9a-9d14-fcead211b08d",
          "cacheHitRate": 0.9031434815813301,
          "streamCancellation": false,
          "throughput": {
            "p50": 449.5,
            "p75": 291,
            "p90": 156.7,
            "p95": 108.4,
            "p99": 42.57
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fast",
          "tier": "priority",
          "rates": [
            0.7,
            0.028,
            2.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "9fc48605-5069-412e-81af-f7585d882111",
          "cacheHitRate": 0.874596425568202,
          "streamCancellation": false,
          "throughput": {
            "p50": 495,
            "p75": 351,
            "p90": 218.4,
            "p95": 146.6,
            "p99": 60.88
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/fast",
          "tier": "priority",
          "rates": [
            0.9,
            0.085,
            3.65
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c389e032-ac6b-4674-8aa7-038efdce7960",
          "cacheHitRate": 0.9231206423845885,
          "streamCancellation": false,
          "throughput": {
            "p50": 621,
            "p75": 339.5,
            "p90": 203,
            "p95": 155,
            "p99": 97
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 2,
      "volume": "26.7T",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.04,
            0.0111,
            0.3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "913e3d9a-dc7e-4e84-b892-35169efa3de3",
          "cacheHitRate": 0.9331803084244945,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 129,
            "p90": 90,
            "p95": 70,
            "p99": 38.91
          }
        },
        {
          "provider": "Ambient",
          "tag": "ambient/fp4",
          "tier": null,
          "rates": [
            0.045,
            0.0025,
            0.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "0b9ff844-f426-4954-93e9-ff58f6c7cfcd",
          "cacheHitRate": 0.8696667502170262,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 60,
            "p90": 47,
            "p95": 41,
            "p99": 29
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.045,
            0.0025,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "448020c2-5922-46c6-b994-849a58da32d8",
          "cacheHitRate": 0.5966692798030264,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 48,
            "p90": 24,
            "p95": 16,
            "p99": 8
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs",
          "tier": null,
          "rates": [
            0.05,
            0.003,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c761fd08-36e0-4e18-9b6e-c5702325fe7e",
          "cacheHitRate": 0.9118140768872273,
          "streamCancellation": false,
          "throughput": {
            "p50": 120,
            "p75": 80,
            "p90": 46,
            "p95": 21.55,
            "p99": 9
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp4",
          "tier": null,
          "rates": [
            0.05,
            0.003,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e9ec4131-d517-4d00-8e5f-6232001de29e",
          "cacheHitRate": 0.9259816567330207,
          "streamCancellation": false,
          "throughput": {
            "p50": 189,
            "p75": 138,
            "p90": 100,
            "p95": 84,
            "p99": 58
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/fp8",
          "tier": null,
          "rates": [
            0.05,
            0.003,
            0.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "91aeefa7-9cc4-4935-9f11-84e016617eca",
          "cacheHitRate": 0.9146648276582178,
          "streamCancellation": true,
          "throughput": {
            "p50": 258,
            "p75": 169,
            "p90": 117,
            "p95": 96,
            "p99": 51.91
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.001,
            0.28
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8151dfde-838e-419d-95a3-f71683de8579",
          "cacheHitRate": 0.9523170333527393,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 104,
            "p90": 81,
            "p95": 66,
            "p99": 38
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            0.066,
            0.0065,
            0.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "66d4851d-7738-4948-9d40-2ab6dc54f895",
          "cacheHitRate": 0.9074986887794797,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 125,
            "p90": 92,
            "p95": 73,
            "p99": 40
          }
        },
        {
          "provider": "Hyperbolic",
          "tag": "hyperbolic/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.0014,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "07781316-fdbf-44d4-8e13-10225dc1ddc0",
          "cacheHitRate": 0.8147138393523079,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 85,
            "p90": 60,
            "p95": 49,
            "p99": 32
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.07,
            0.007,
            0.567
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a74ca7c9-69a5-461d-ad10-93e3c04267b9",
          "cacheHitRate": 0.8658520837687609,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 122,
            "p90": 94,
            "p95": 78,
            "p99": 42
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.007,
            0.567
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4231aea9-73af-4a2f-bd14-660b1d8b13b2",
          "cacheHitRate": 0.7917785292677582,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 140,
            "p90": 115,
            "p95": 98,
            "p99": 65
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot/flex",
          "tier": "flex",
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "7039d8d5-b9e2-4c9b-9e1d-3af7048a653d",
          "cacheHitRate": 0.9201328763611615,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 89,
            "p90": 47,
            "p95": 28,
            "p99": 9
          }
        },
        {
          "provider": "StepFun",
          "tag": "stepfun/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "66be8e3a-dd2d-4845-83d1-20d18305ae02",
          "cacheHitRate": 0.9371698690175406,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 121,
            "p90": 90,
            "p95": 73,
            "p99": 44.91
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.0784,
            0.0023,
            0.2352
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "fab84a92-0dba-4e03-a334-79d7c9c233c6",
          "cacheHitRate": 0.9147044267950053,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 43,
            "p90": 11,
            "p95": 7,
            "p99": 3
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            0.09,
            0.00015,
            0.3
          ],
          "status": -5,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8f31c510-c6ab-4ce3-9c0d-162d2d78fe02",
          "cacheHitRate": 0.9622069265236607,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 116,
            "p90": 71,
            "p95": 48.45,
            "p99": 1
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.09,
            0.00015,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a79e9269-183e-4bf8-8d54-6f667d8be0b0",
          "cacheHitRate": 0.9312453096353182,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 108,
            "p90": 66.4,
            "p95": 46,
            "p99": 2
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.098,
            0.0029,
            0.294
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a34868e3-d8e3-46c4-acf2-19c86ae3365a",
          "cacheHitRate": 0.9089227860252049,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 118,
            "p90": 89,
            "p95": 77,
            "p99": 55
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.1,
            0.003,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "92b83e0c-2db1-40d0-b69a-b36b555c8592",
          "cacheHitRate": 0.9154868409791419,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 130,
            "p90": 91,
            "p95": 70,
            "p99": 37
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.105,
            0.0021,
            0.42
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "c26e4e2a-a739-4930-b69e-c454c9d4ae21",
          "cacheHitRate": 0.34756458560897774,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 37,
            "p90": 30,
            "p95": 26,
            "p99": 19
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.11,
            0.0044,
            0.44
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "0952b9e3-8358-4245-b7a1-93e7dafbd81a",
          "cacheHitRate": 0.9351323233576732,
          "streamCancellation": false,
          "throughput": {
            "p50": 165,
            "p75": 129,
            "p90": 103,
            "p95": 88,
            "p99": 59
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            0.12,
            0.0024,
            0.48
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "80af3df1-c7a8-4988-867a-4bb407304155",
          "cacheHitRate": 0.9348583273402549,
          "streamCancellation": false,
          "throughput": {
            "p50": 178,
            "p75": 135,
            "p90": 109,
            "p95": 92,
            "p99": 66
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp8",
          "tier": null,
          "rates": [
            0.135,
            0.002,
            0.23
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "485d24f3-be58-4b01-b08e-62f7b9f1f6ac",
          "cacheHitRate": 0.9159461891815421,
          "streamCancellation": true,
          "throughput": {
            "p50": 172.5,
            "p75": 129,
            "p90": 102,
            "p95": 83.55,
            "p99": 57
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect",
          "tier": null,
          "rates": [
            0.1358,
            0.007,
            0.7
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2b9b6bb4-dec5-474f-bfc9-7ade62a8f0a4",
          "cacheHitRate": 0.8982873203338189,
          "streamCancellation": false,
          "throughput": {
            "p50": 286,
            "p75": 215,
            "p90": 153,
            "p95": 131,
            "p99": 85
          }
        },
        {
          "provider": "Anyscale",
          "tag": "anyscale",
          "tier": null,
          "rates": [
            0.144,
            0.00288,
            0.576
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "079a58bc-0184-40b5-87ad-235e08a7ae5b",
          "cacheHitRate": 0.9547717428664698,
          "streamCancellation": false,
          "throughput": {
            "p50": 187,
            "p75": 138,
            "p90": 108,
            "p95": 93,
            "p99": 64
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/flex",
          "tier": "flex",
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c68208f1-385e-4b1b-b2dd-007afc78497f",
          "cacheHitRate": 0.9398635308843108,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 69,
            "p90": 38,
            "p95": 25,
            "p99": 8
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9f90ca83-58b7-4ccb-8489-f15175902d5c",
          "cacheHitRate": 0.9187861903957619,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 123,
            "p90": 89,
            "p95": 72,
            "p99": 33
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.006,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "80ff1ad9-0bb9-4b02-8708-097af3b845de",
          "cacheHitRate": 0.9464482607560705,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 102,
            "p90": 79,
            "p95": 70.6,
            "p99": 49
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.18,
            0.0036,
            0.72
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "7be9abfd-5172-47b6-8950-0fc8c98318e6",
          "cacheHitRate": 0.9409513720161085,
          "streamCancellation": false,
          "throughput": {
            "p50": 213,
            "p75": 153,
            "p90": 101,
            "p95": 82.55,
            "p99": 50
          },
          "schedule": [
            {
              "rates": [
                0.09,
                0.0018,
                0.36
              ],
              "utc_days": [
                "saturday",
                "sunday"
              ]
            },
            {
              "rates": [
                0.09,
                0.0018,
                0.36
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 0,
              "utc_end": 100
            },
            {
              "rates": [
                0.18,
                0.0036,
                0.72
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 100,
              "utc_end": 400
            },
            {
              "rates": [
                0.09,
                0.0018,
                0.36
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 400,
              "utc_end": 600
            },
            {
              "rates": [
                0.18,
                0.0036,
                0.72
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 600,
              "utc_end": 1000
            },
            {
              "rates": [
                0.09,
                0.0018,
                0.36
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 1000,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.195,
            0.0039,
            0.78
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ca094cda-a75e-4d5f-bb36-4758e79f4d18",
          "cacheHitRate": 0.8617032417292355,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 110,
            "p90": 79,
            "p95": 64,
            "p99": 40
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.003,
            0.45
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5aeb824f-5c97-4fc2-8a13-d1ccb8efefa1",
          "cacheHitRate": 0.9656174112443747,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 94,
            "p90": 70,
            "p95": 57,
            "p99": 32
          }
        },
        {
          "provider": "Together",
          "tag": "together/spot",
          "tier": null,
          "rates": [
            0.2,
            0.004,
            0.8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "af5a8b31-5574-4cb8-83f4-10f1fb64e6a1",
          "cacheHitRate": 0.9558790352663986,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 87,
            "p90": 57.1,
            "p95": 43,
            "p99": 26
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp8",
          "tier": null,
          "rates": [
            0.2117,
            0.00511,
            0.876
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "79433609-9bff-4ceb-b5c4-59b9884749ca",
          "cacheHitRate": 0.8882729382162169,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 119,
            "p90": 78,
            "p95": 51,
            "p99": 28
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us/spot",
          "tier": null,
          "rates": [
            0.225,
            0.0045,
            0.9
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "390ea7d7-0b33-4cb4-ac95-9b201d50824a",
          "cacheHitRate": 0.9177706016798804,
          "streamCancellation": true,
          "throughput": {
            "p50": 216,
            "p75": 142,
            "p90": 86,
            "p95": 68,
            "p99": 52
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.235,
            0.02,
            0.106
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "e768a23f-2848-4af0-a7c0-c02cf79ed41c",
          "cacheHitRate": 0.9732340813320494,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 133,
            "p90": 97,
            "p95": 81,
            "p99": 62
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/contributor",
          "tier": null,
          "rates": [
            0.24,
            0.0056,
            0.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "train",
          "endpointId": "3301e21b-bfdf-4e2c-8a6b-81f29390eb93",
          "cacheHitRate": 0.5143980355445122,
          "streamCancellation": false,
          "throughput": {
            "p50": 129,
            "p75": 97.25,
            "p90": 64,
            "p95": 48.05,
            "p99": 31
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            0.25,
            0.005,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "edae2c86-a199-447d-83fb-11f5dcac70b3",
          "cacheHitRate": 0.9685532864875437,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 97,
            "p90": 69,
            "p95": 56,
            "p99": 33
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.28,
            0.006,
            1.13
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6b6dd19c-9bdc-4d62-b0ef-5d663bdb3efb",
          "cacheHitRate": 0.6887316517798415,
          "streamCancellation": true,
          "throughput": {
            "p50": 75,
            "p75": 60,
            "p90": 50,
            "p95": 45,
            "p99": 32
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c4dbf623-9590-4e94-8979-ea518f81acd6",
          "cacheHitRate": 0.9767300987468803,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 144,
            "p90": 100,
            "p95": 83,
            "p99": 49
          }
        },
        {
          "provider": "Google",
          "tag": "google-vertex/global",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "safety",
          "endpointId": "a3a78120-bb56-4725-b56d-153bac01cc03",
          "cacheHitRate": 0.9176988353783592,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 62,
            "p90": 46,
            "p95": 36,
            "p99": 25.86
          }
        },
        {
          "provider": "Near AI",
          "tag": "near-ai",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a23bb39d-2e0a-476d-8a41-f69f73079b02",
          "cacheHitRate": 0.148293822713333,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 39.75,
            "p90": 29,
            "p95": 23,
            "p99": 18
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.007,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "2d4b3d45-280e-4f98-94b5-01000903c01d",
          "cacheHitRate": 0.9567468217108785,
          "streamCancellation": false,
          "throughput": {
            "p50": 180,
            "p75": 123,
            "p90": 75,
            "p95": 56,
            "p99": 33
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "34cd16bf-a525-40b2-beeb-5f1809202c06",
          "cacheHitRate": 0.9545131651627695,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 156,
            "p90": 105,
            "p95": 83,
            "p99": 49
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ac9eda21-1d18-4d95-b9fa-19bbcbdcc4fd",
          "cacheHitRate": 0.9210701588832547,
          "streamCancellation": true,
          "throughput": {
            "p50": 252.5,
            "p75": 201.75,
            "p90": 142,
            "p95": 108.75,
            "p99": 53.75
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "bddfc3ba-e63a-443d-9adb-d4cef7ec7ac0",
          "cacheHitRate": 0.8589712743798061,
          "streamCancellation": true,
          "throughput": {
            "p50": 214,
            "p75": 154,
            "p90": 105,
            "p95": 84,
            "p99": 57.19
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            0.375,
            0.0075,
            1.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "737cf791-2d65-4bd3-9e3c-c6f6be358ef3",
          "cacheHitRate": 0.9539831198072257,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 146,
            "p90": 104,
            "p95": 85,
            "p99": 54.07
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us",
          "tier": null,
          "rates": [
            0.39,
            0.0091,
            1.56
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b04c551c-e098-4fb6-8403-f8032c02dc76",
          "cacheHitRate": 0.9556300495329357,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 90,
            "p90": 75,
            "p95": 66.8,
            "p99": 39.48
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten",
          "tier": null,
          "rates": [
            0.39,
            0.0091,
            1.56
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b7371050-21e6-47a4-b538-ff56d9aa2eb6",
          "cacheHitRate": 0.7581603005547293,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 133,
            "p90": 104,
            "p95": 83,
            "p99": 44
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us",
          "tier": null,
          "rates": [
            0.45,
            0.009,
            1.8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c857cf2a-1fc7-42f0-8318-fff11e6a28fe",
          "cacheHitRate": 0.6208047384149886,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 80.75,
            "p90": 65,
            "p95": 61,
            "p99": 53
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/fast",
          "tier": "priority",
          "rates": [
            0.5,
            0.01,
            2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "47bc0c60-62db-4790-930b-5a1027fd9ca4",
          "cacheHitRate": 0.7952375933059808,
          "streamCancellation": true,
          "throughput": {
            "p50": 418,
            "p75": 340,
            "p90": 229,
            "p95": 163,
            "p99": 119
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp8/fast",
          "tier": "priority",
          "rates": [
            0.58,
            0.014,
            2.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "67a64d45-797f-4c35-917e-46088d833ee6",
          "cacheHitRate": 0.9163271856906251,
          "streamCancellation": true,
          "throughput": {
            "p50": 278,
            "p75": 193,
            "p90": 123,
            "p95": 93.8,
            "p99": 57
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/fp8/fast",
          "tier": "priority",
          "rates": [
            0.6,
            0.012,
            2.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a8c43153-6357-4523-ac47-0b0fc9a48c0d",
          "cacheHitRate": 0.7317297743814801,
          "streamCancellation": true,
          "throughput": {
            "p50": 506,
            "p75": 443,
            "p90": 291.1,
            "p95": 187,
            "p99": 139.91
          }
        },
        {
          "provider": "Together",
          "tag": "together/fast",
          "tier": "priority",
          "rates": [
            0.6,
            0.012,
            2.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "74a36662-3388-4d6e-a961-7cc4affcff4c",
          "cacheHitRate": 0.7821146616471393,
          "streamCancellation": true,
          "throughput": {
            "p50": 289,
            "p75": 222,
            "p90": 181,
            "p95": 162,
            "p99": 125.6
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            0.78,
            0.0182,
            3.12
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "007b95bb-8801-418c-9e63-befebc714fe0",
          "cacheHitRate": 0.9381954763904925,
          "streamCancellation": true,
          "throughput": {
            "p50": 533,
            "p75": 301.25,
            "p90": 177.9,
            "p95": 127.45,
            "p99": 71.49
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/ultrafast",
          "tier": "ultrafast",
          "rates": [
            1.2,
            0.024,
            4.8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9965c5a5-f2b7-4b33-9737-a28c84dfb40f",
          "cacheHitRate": 0.9857078827788647,
          "streamCancellation": true,
          "throughput": {
            "p50": 398,
            "p75": 235,
            "p90": 143.6,
            "p95": 98.15,
            "p99": 50.49
          }
        }
      ]
    },
    {
      "id": "tencent/hy4.1-flash",
      "name": "Hy4.1 flash",
      "rank": 3,
      "volume": "24.9T",
      "endpoints": [
        {
          "provider": "Tencent",
          "tag": "tencent/fp8",
          "tier": null,
          "rates": [
            0.035,
            0.0015,
            0.1405
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "cd0d35df-1e67-4230-b0f0-67e4e1578b60",
          "cacheHitRate": 0.9456922063577566,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 41,
            "p90": 25,
            "p95": 19,
            "p99": 11
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp4",
          "tier": null,
          "rates": [
            0.055,
            0.00165,
            0.165
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "d65dbac4-fa6a-4a81-aeb8-25c1716f713c",
          "cacheHitRate": 0.8965722332715921,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 62,
            "p90": 38,
            "p95": 25,
            "p99": 10
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.056,
            0.0024,
            0.2248
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "ea65066e-7cdb-4643-b567-7042a9b22b30",
          "cacheHitRate": 0.884007253347412,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 50,
            "p90": 36,
            "p95": 29,
            "p99": 18.91
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.003,
            0.281
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "88b48b73-02af-408c-9885-2bf1824d9347",
          "cacheHitRate": 0.9868322186768417,
          "streamCancellation": false,
          "throughput": {
            "p50": 47,
            "p75": 37,
            "p90": 25.8,
            "p95": 22.2,
            "p99": 17.32
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/int4",
          "tier": null,
          "rates": [
            0.6,
            0.06,
            2.4
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "logs",
          "endpointId": "91eb5887-31d0-4f47-abca-c0ffeecb5a20",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 56,
            "p90": 35,
            "p95": 27,
            "p99": 19.93
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "rank": 4,
      "volume": "9.26T",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.05,
            0.024,
            0.24
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e60ec254-043a-4595-845a-8ffaa1de3d9a",
          "cacheHitRate": 0.8618277029706068,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 102,
            "p90": 78,
            "p95": 66,
            "p99": 47
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.103,
            0.008,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "af51f790-eee7-42bc-82f7-e20bface11d5",
          "cacheHitRate": 0.9074804234215609,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 56,
            "p90": 41,
            "p95": 35,
            "p99": 25
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.103,
            0.008,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "01581782-0dd1-4d87-bb04-e7b44ccfb3c1",
          "cacheHitRate": 0.717588798691263,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 49,
            "p90": 36,
            "p95": 30,
            "p99": 21
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.112,
            0.0034,
            0.336
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "372fff5a-b612-4033-a69b-afdfbf191355",
          "cacheHitRate": 0.8577287344440497,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 48,
            "p90": 37,
            "p95": 31,
            "p99": 21
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            0.12,
            0.0024,
            0.48
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "797ea984-bdf0-4c1d-b89a-1175bcc01896",
          "cacheHitRate": 0.8894395613418384,
          "streamCancellation": false,
          "throughput": {
            "p50": 158,
            "p75": 113,
            "p90": 76,
            "p95": 60,
            "p99": 33
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.12,
            0.008,
            0.64
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "cd359751-fa77-4e2a-b6cf-238ab1d7c341",
          "cacheHitRate": 0.8759804998719628,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 125,
            "p90": 94,
            "p95": 76,
            "p99": 41
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.13,
            0.002,
            0.59
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "63da1026-2fa6-4170-ae75-04229aacbf98",
          "cacheHitRate": 0.869622684934157,
          "streamCancellation": true,
          "throughput": {
            "p50": 207.5,
            "p75": 134,
            "p90": 99,
            "p95": 83,
            "p99": 46
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.131,
            0.003,
            0.523
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4079f024-896f-43c9-8d36-31fd9d370c6c",
          "cacheHitRate": 0.4033899863796446,
          "streamCancellation": false,
          "throughput": {
            "p50": 143,
            "p75": 89.25,
            "p90": 53.5,
            "p95": 40,
            "p99": 19.85
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.0042,
            0.42
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "519706ce-5bef-4de6-a755-71cc3c3ac632",
          "cacheHitRate": 0.8560279266599712,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 109,
            "p90": 83,
            "p95": 73,
            "p99": 59
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c2a1fb64-77b5-4ecf-9e28-7d3b901a329f",
          "cacheHitRate": 0.8800958750568136,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 153,
            "p90": 105,
            "p95": 86,
            "p99": 63
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "cbe9d395-ccb6-404c-83ba-77949af97af2",
          "cacheHitRate": 0.7925954582299477,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 173,
            "p90": 136.1,
            "p95": 117,
            "p99": 81
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.18,
            0.0036,
            0.72
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "d1f43d02-0a4e-4ada-8b10-402652b8628f",
          "cacheHitRate": 0.9459574947764146,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 91,
            "p90": 67,
            "p95": 56,
            "p99": 35
          },
          "schedule": [
            {
              "rates": [
                0.09,
                0.0018,
                0.36
              ],
              "utc_days": [
                "saturday",
                "sunday"
              ]
            },
            {
              "rates": [
                0.09,
                0.0018,
                0.36
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 0,
              "utc_end": 100
            },
            {
              "rates": [
                0.18,
                0.0036,
                0.72
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 100,
              "utc_end": 400
            },
            {
              "rates": [
                0.09,
                0.0018,
                0.36
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 400,
              "utc_end": 600
            },
            {
              "rates": [
                0.18,
                0.0036,
                0.72
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 600,
              "utc_end": 1000
            },
            {
              "rates": [
                0.09,
                0.0018,
                0.36
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 1000,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            0.19,
            0.012,
            0.65
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "3b102278-13e5-425c-8c4f-7a1915b67f69",
          "cacheHitRate": 0.8481797802833859,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 112,
            "p90": 84,
            "p95": 70,
            "p99": 48
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.195,
            0.003,
            0.66
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "97c3fefa-a53a-408e-8725-56f19f74d867",
          "cacheHitRate": 0.9036325569141666,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 117,
            "p90": 92,
            "p95": 76,
            "p99": 45
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.195,
            0.0039,
            0.78
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b5ad7fa4-0c6a-4e26-b69f-83e4dcdc2d42",
          "cacheHitRate": 0.9028544759945312,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 124,
            "p90": 83,
            "p95": 65,
            "p99": 37
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.21,
            0.0063,
            0.63
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1c43265f-bc7d-428e-9853-0174228afc2a",
          "cacheHitRate": 0.8523885056816164,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 102,
            "p90": 80,
            "p95": 71,
            "p99": 59
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp8",
          "tier": null,
          "rates": [
            0.2117,
            0.00511,
            0.876
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "df2351f0-e115-4409-8c89-f52be95b1f86",
          "cacheHitRate": 0.8634894807484887,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 140,
            "p90": 97,
            "p95": 81,
            "p99": 51
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us/spot",
          "tier": null,
          "rates": [
            0.225,
            0.0045,
            0.9
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e2a626d9-d0f8-4af9-9aa1-7e9b6596c643",
          "cacheHitRate": 0.7588152019744859,
          "streamCancellation": true,
          "throughput": {
            "p50": 221,
            "p75": 157,
            "p90": 108,
            "p95": 90,
            "p99": 58
          }
        },
        {
          "provider": "Google",
          "tag": "google-vertex/global",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "safety",
          "endpointId": "6a7cb651-61dd-468f-9831-3d123e8b25b0",
          "cacheHitRate": 0.8679093931477093,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 47,
            "p90": 34,
            "p95": 18,
            "p99": 11
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us",
          "tier": null,
          "rates": [
            0.3,
            0.007,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a62a98d3-516b-489f-9bb0-c93fe722d771",
          "cacheHitRate": 0.7158187671035574,
          "streamCancellation": true,
          "throughput": {
            "p50": 250,
            "p75": 211,
            "p90": 158,
            "p95": 124,
            "p99": 70
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "57e1cb3e-9762-4ee1-a67c-259bd3af24b7",
          "cacheHitRate": 0.9000544972390402,
          "streamCancellation": true,
          "throughput": {
            "p50": 358,
            "p75": 259,
            "p90": 198,
            "p95": 168,
            "p99": 103
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "0c8e1842-eb9a-43bd-890c-23546265a127",
          "cacheHitRate": 0.5803443008977823,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 32.5,
            "p90": 26,
            "p95": 20.2,
            "p99": 13.24
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "6d3097fa-d574-4327-ad9d-ff17cd3bd280",
          "cacheHitRate": 0.8848715032430063,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 116,
            "p90": 79.2,
            "p95": 61,
            "p99": 33.44
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten",
          "tier": null,
          "rates": [
            0.3,
            0.007,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1df51a79-4ff9-4291-9317-7aa2855d8c3a",
          "cacheHitRate": 0.8825734567185803,
          "streamCancellation": true,
          "throughput": {
            "p50": 226,
            "p75": 178,
            "p90": 123,
            "p95": 93,
            "p99": 49
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "753f4846-b32c-40a3-a10f-d2b33ea70464",
          "cacheHitRate": 0.6068578313420879,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 126,
            "p90": 91.6,
            "p95": 76,
            "p99": 30.76
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.3,
            0.006,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "834bf093-089a-4442-bc64-8adce8b83e39",
          "cacheHitRate": 0.9641690430258013,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 83,
            "p90": 56.1,
            "p95": 45,
            "p99": 21
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            0.375,
            0.0075,
            1.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "02b86318-badf-44de-b10f-1a0a179c2187",
          "cacheHitRate": 0.8959864199493877,
          "streamCancellation": true,
          "throughput": {
            "p50": 340,
            "p75": 252.75,
            "p90": 190.1,
            "p95": 155,
            "p99": 77.91
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            0.45,
            0.009,
            1.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "eadc4b27-f898-4d5c-ae81-5e7d83a5c423",
          "cacheHitRate": 0.864302993210172,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 146,
            "p90": 126,
            "p95": 106.95,
            "p99": 76.32
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us",
          "tier": null,
          "rates": [
            0.45,
            0.009,
            1.8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b69086f3-e5bb-4b57-a1c0-b507bc447ec8",
          "cacheHitRate": 0.9167094987040441,
          "streamCancellation": true,
          "throughput": {
            "p50": 211,
            "p75": 160,
            "p90": 119,
            "p95": 98,
            "p99": 47
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp8/fast",
          "tier": "priority",
          "rates": [
            0.58,
            0.014,
            2.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "5745bcb7-20b7-48f2-9c21-b006c9b7f89a",
          "cacheHitRate": 0.8970805997150246,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 130,
            "p90": 111,
            "p95": 100.7,
            "p99": 76.88
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "rank": 5,
      "volume": "6.46T",
      "endpoints": [
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot/flex",
          "tier": "flex",
          "rates": [
            0.0375,
            0.0075,
            0.125
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d0adaf0a-bb95-4f05-9616-ddcdbaa93acf",
          "cacheHitRate": 0.735724262271492,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 38,
            "p90": 26,
            "p95": 20,
            "p99": 13
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.042,
            0.041,
            0.184
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "f4829435-d932-4798-8489-21d56770f093",
          "cacheHitRate": 0.8471874294755142,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 124,
            "p90": 94,
            "p95": 77,
            "p99": 41.91
          }
        },
        {
          "provider": "Ornn",
          "tag": "ornn/fp8",
          "tier": null,
          "rates": [
            0.058,
            0.013,
            0.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "b31fd06d-038f-4c55-a736-57187300d89a",
          "cacheHitRate": 0.5386398120596818,
          "streamCancellation": false,
          "throughput": {
            "p50": 170,
            "p75": 141,
            "p90": 115,
            "p95": 100,
            "p99": 73
          }
        },
        {
          "provider": "Pareto Inference",
          "tag": "pareto-inference/nvfp4",
          "tier": null,
          "rates": [
            0.0585,
            0.0156,
            0.235
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "0924c011-4abd-42ef-a8fe-92e66918796a",
          "cacheHitRate": 0.8624958887496571,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 54,
            "p90": 38,
            "p95": 29,
            "p99": 15
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp4",
          "tier": null,
          "rates": [
            0.07,
            0.015,
            0.24
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "d519fc5c-1a69-4318-b899-f3f3d18fec14",
          "cacheHitRate": 0.7421581472812478,
          "streamCancellation": false,
          "throughput": {
            "p50": 113,
            "p75": 75,
            "p90": 51,
            "p95": 16,
            "p99": 8
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream/nvfp4",
          "tier": null,
          "rates": [
            0.07,
            0.03,
            0.25
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "04e6c4a9-e7dc-4cc5-8b51-cdc18f867992",
          "cacheHitRate": 0.9094871793036153,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 109,
            "p90": 80,
            "p95": 62,
            "p99": 31.91
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/nvfp4",
          "tier": null,
          "rates": [
            0.074,
            0.02,
            0.24
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "d3f43587-c8e3-4a3d-897a-5a74ec4cae25",
          "cacheHitRate": 0.6955510635056775,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 100.75,
            "p90": 76,
            "p95": 61,
            "p99": 38
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.075,
            0.015,
            0.25
          ],
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "331c15cd-a006-437a-b8da-91fdc9c26d29",
          "cacheHitRate": 0.5934238751466929,
          "streamCancellation": true,
          "throughput": {
            "p50": 91.5,
            "p75": 64,
            "p90": 37,
            "p95": 23.75,
            "p99": 12.45
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/flex",
          "tier": "flex",
          "rates": [
            0.075,
            0.015,
            0.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9ac61de3-7520-4676-85fd-5d07fec79e4f",
          "cacheHitRate": 0.6013834011431489,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 49,
            "p90": 35.4,
            "p95": 28.2,
            "p99": 14
          }
        },
        {
          "provider": "KT",
          "tag": "kt/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.015,
            0.25
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "fbae3257-3d0f-42a6-a0f2-421e45ec856d",
          "cacheHitRate": 0.7875824893795521,
          "streamCancellation": false,
          "throughput": {
            "p50": 100,
            "p75": 73,
            "p90": 45.1,
            "p95": 29,
            "p99": 12
          }
        },
        {
          "provider": "DekaLLM",
          "tag": "dekallm",
          "tier": null,
          "rates": [
            0.08,
            0.024,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ed2af902-42fc-4f3f-9b4e-8bd1e982aa49",
          "cacheHitRate": 0.8495385214982653,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 68,
            "p90": 36,
            "p95": 26,
            "p99": 8.21
          }
        },
        {
          "provider": "Near AI",
          "tag": "near-ai/fp8",
          "tier": null,
          "rates": [
            0.08,
            0.012,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "77639dbf-5536-4e9f-9ae0-e5f9ea9eab40",
          "cacheHitRate": 0.8210089225289839,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 48,
            "p90": 36,
            "p95": 30,
            "p99": 20
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.0885,
            0.0177,
            0.295
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "49ac1aa8-9ae7-4212-b505-ef0e91dfc9d7",
          "cacheHitRate": 0.7284532517772357,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 35,
            "p90": 30,
            "p95": 26,
            "p99": 17
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.0975,
            0.0195,
            0.325
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1febec4d-c3c0-4fa3-9758-dae2e3092053",
          "cacheHitRate": 0.8285473153417959,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 108,
            "p90": 78,
            "p95": 64,
            "p99": 39
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.03,
            0.34
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "384e78f1-dfc0-48ad-ae3d-f29d7105bb56",
          "cacheHitRate": 0.8075690345388814,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 55,
            "p90": 46,
            "p95": 40,
            "p99": 30
          }
        },
        {
          "provider": "OpenInference",
          "tag": "open-inference/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.015,
            0.38
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "bd0939a3-6374-4d3c-ac5c-4669252d7527",
          "cacheHitRate": 0.9070020238270202,
          "streamCancellation": true,
          "throughput": {
            "p50": 257.5,
            "p75": 151,
            "p90": 84,
            "p95": 54,
            "p99": 15
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.03,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "49deec2a-075d-4fb2-bec7-6889e7d975d4",
          "cacheHitRate": 0.3119282609646002,
          "streamCancellation": false,
          "throughput": {
            "p50": 13,
            "p75": 7,
            "p90": 3.9,
            "p95": 2,
            "p99": 2
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/nvfp4",
          "tier": null,
          "rates": [
            0.11,
            0.02,
            0.6
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "81b2ef52-3735-4d9a-a8d1-b8017e67cef4",
          "cacheHitRate": 0.9179526222418527,
          "streamCancellation": true,
          "throughput": {
            "p50": 207,
            "p75": 142.75,
            "p90": 98,
            "p95": 77,
            "p99": 44
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us/spot",
          "tier": null,
          "rates": [
            0.1125,
            0.0225,
            0.375
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "01d25e65-9287-45de-8f33-f6700ca90c91",
          "cacheHitRate": 0.7794817556126398,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 118,
            "p90": 88,
            "p95": 70,
            "p99": 36
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/nvfp4",
          "tier": null,
          "rates": [
            0.12,
            0.02,
            0.38
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "107375f6-fb9f-4dd5-bbdf-fa7957caabab",
          "cacheHitRate": 0.9109133420518173,
          "streamCancellation": true,
          "throughput": {
            "p50": 189,
            "p75": 122,
            "p90": 90,
            "p95": 74,
            "p99": 42
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/contributor",
          "tier": null,
          "rates": [
            0.12,
            0.024,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "train",
          "endpointId": "92281898-1bd6-4780-9c0d-41f14829371f",
          "cacheHitRate": 0.8054145086838314,
          "streamCancellation": false,
          "throughput": {
            "p50": 167.5,
            "p75": 120,
            "p90": 77,
            "p95": 57.05,
            "p99": 22.12
          }
        },
        {
          "provider": "Hyperbolic",
          "tag": "hyperbolic/zdr/bf16",
          "tier": null,
          "rates": [
            0.12,
            0.024,
            0.4
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "5ecb411f-fc72-4a4c-adcd-7f043329a8b5",
          "cacheHitRate": 0.7108605391317226,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 90,
            "p90": 64,
            "p95": 51.15,
            "p99": 34.83
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            0.12,
            0.024,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "10b60d49-178d-4f55-9765-3ed0c6ed0176",
          "cacheHitRate": 0.4084203050468473,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 55,
            "p90": 42,
            "p95": 34,
            "p99": 21
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/fp4",
          "tier": null,
          "rates": [
            0.12,
            0.024,
            0.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "51375f40-3be7-48e7-b753-d58edebdef27",
          "cacheHitRate": 0.7308684660801218,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 87,
            "p90": 66,
            "p95": 56,
            "p99": 40
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
          "tier": null,
          "rates": [
            0.1275,
            0.0255,
            0.425
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f1e7c5c4-56e9-4278-81c1-b988de9d8f88",
          "cacheHitRate": 0.9316909296798993,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 107,
            "p90": 67,
            "p95": 48,
            "p99": 24
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.13,
            0.026,
            0.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "565f1577-f737-412c-9690-0a414ba8fb84",
          "cacheHitRate": 0.8186639417115874,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 84,
            "p90": 66,
            "p95": 57,
            "p99": 39
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.13,
            0.026,
            0.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7688c4bb-df42-4097-a964-cf038b69f7f2",
          "cacheHitRate": 0.8799802800910137,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 85,
            "p90": 65.6,
            "p95": 56.3,
            "p99": 41
          }
        },
        {
          "provider": "Makora",
          "tag": "makora/fp4",
          "tier": null,
          "rates": [
            0.14,
            0.024,
            0.29
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7a8e74c9-df09-4a74-9d9b-3c7263c86cdc",
          "cacheHitRate": 0.6930200974841608,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 33.25,
            "p90": 25.8,
            "p95": 18.85,
            "p99": 11.7
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "097932ea-f55e-4658-9312-536e16051f64",
          "cacheHitRate": 0.8974235324346921,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 127,
            "p90": 90,
            "p95": 71,
            "p99": 41
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "208e4cff-3bb3-4c8e-bbf0-edf9dd620385",
          "cacheHitRate": 0.39226304035157183,
          "streamCancellation": true,
          "throughput": {
            "p50": 31.5,
            "p75": 28,
            "p90": 26.7,
            "p95": 19.85,
            "p99": 11.08
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "9ef14aca-3683-430e-8a01-ad33cccc7a72",
          "cacheHitRate": 0.5982626392747733,
          "streamCancellation": false,
          "throughput": {
            "p50": 188,
            "p75": 129,
            "p90": 82,
            "p95": 69,
            "p99": 36.47
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "86ef90d1-c280-48e8-95b3-e3d3b26d1e6e",
          "cacheHitRate": 0.8529564163527233,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 48,
            "p90": 35,
            "p95": 29,
            "p99": 21
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a2e983c1-2f37-48eb-b931-1d0e6e8d89c5",
          "cacheHitRate": 0.8027816163629634,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 70,
            "p90": 33,
            "p95": 25,
            "p99": 17
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "516713c5-3500-49b4-88c6-6b342b2c800c",
          "cacheHitRate": 0.6316106354397586,
          "streamCancellation": true,
          "throughput": {
            "p50": 218,
            "p75": 144,
            "p90": 114,
            "p95": 96,
            "p99": 63
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/nvfp4",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "7c22a43e-fac7-4201-bdc2-226a97e8a0d7",
          "cacheHitRate": 0.8544957490412796,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 117,
            "p90": 86,
            "p95": 70,
            "p99": 35
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1f64afbd-4c77-4708-b9d7-06961b3d8854",
          "cacheHitRate": 0.7780463582784629,
          "streamCancellation": true,
          "throughput": {
            "p50": 233,
            "p75": 160,
            "p90": 134,
            "p95": 114.55,
            "p99": 75
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "f11e0445-97f5-4cf1-8acb-d9bb16b5b278",
          "cacheHitRate": 0.7435354586919055,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 93,
            "p90": 71,
            "p95": 56.4,
            "p99": 25
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "132d6a0f-aa11-4dfb-8b08-15783ea353c1",
          "cacheHitRate": 0.9440250641724216,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 84,
            "p90": 65,
            "p95": 57,
            "p99": 42
          }
        },
        {
          "provider": "Z.AI",
          "tag": "z-ai/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "8e9fe48b-2f91-41c3-a8a7-e4a93a8c4ff0",
          "cacheHitRate": 0.41157792949269856,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 38,
            "p90": 33,
            "p95": 30,
            "p99": 22
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp8",
          "tier": null,
          "rates": [
            0.16,
            0.05,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ab94d8f1-6d0e-4f86-9951-c8bbf2b5a562",
          "cacheHitRate": 0.6763347849448694,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 62,
            "p90": 33,
            "p95": 21,
            "p99": 9
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/us",
          "tier": null,
          "rates": [
            0.175,
            0.0225,
            0.625
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4557c192-2c06-426e-ba9f-acfcee110c42",
          "cacheHitRate": 0.8897931079533934,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 27,
            "p90": 24,
            "p95": 22.1,
            "p99": 16.44
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.175,
            0.0225,
            0.625
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4ac6be6b-0e23-4957-a4c4-b556defbecfb",
          "cacheHitRate": 0.8915322119634624,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 28,
            "p90": 24.8,
            "p95": 21,
            "p99": 17.76
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            0.1875,
            0.0375,
            0.625
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b04b7be8-e438-4531-ad54-a1a09386b766",
          "cacheHitRate": 0.8810675126646766,
          "streamCancellation": true,
          "throughput": {
            "p50": 229,
            "p75": 170,
            "p90": 121,
            "p95": 98,
            "p99": 68
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            0.1875,
            0.0375,
            0.625
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8d0a00fc-ca4e-4822-a1bd-62fe5e617050",
          "cacheHitRate": 0.63495690746843,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 122,
            "p90": 93,
            "p95": 83,
            "p99": 54.76
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            0.195,
            0.039,
            0.65
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1a652828-0813-4a86-8af1-b13f503b59ce",
          "cacheHitRate": 0.875013586754832,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 86,
            "p90": 65,
            "p95": 51,
            "p99": 30
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us",
          "tier": null,
          "rates": [
            0.225,
            0.045,
            0.75
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d5e5b37c-75fd-480e-9a1b-0d574a5edcc5",
          "cacheHitRate": 0.7991504964344024,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 108,
            "p90": 71,
            "p95": 49.15,
            "p99": 27.03
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.225,
            0.045,
            0.75
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "8e427c3a-c460-4db7-a40f-227b6d2ed05a",
          "cacheHitRate": 0.783414240770369,
          "streamCancellation": true,
          "throughput": {
            "p50": 309,
            "p75": 181,
            "p90": 115,
            "p95": 91,
            "p99": 41
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/turbo",
          "tier": "priority",
          "rates": [
            0.4,
            0.08,
            1.3
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "ef1baaf7-6789-4665-a4e3-b3e8f1b0bb8b",
          "cacheHitRate": 0.8175452048061537,
          "streamCancellation": true,
          "throughput": {
            "p50": 298,
            "p75": 220,
            "p90": 164,
            "p95": 134,
            "p99": 80
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/nvfp4/fast",
          "tier": "priority",
          "rates": [
            0.4,
            0.08,
            1.3
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "c14085bf-9552-4419-9abe-6069cc0205f2",
          "cacheHitRate": 0.8252132706210347,
          "streamCancellation": true,
          "throughput": {
            "p50": 368,
            "p75": 247,
            "p90": 166,
            "p95": 136,
            "p99": 95.31
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "rank": 6,
      "volume": "5.83T",
      "endpoints": [
        {
          "provider": "KT",
          "tag": "kt/mxfp4",
          "tier": null,
          "rates": [
            0.3,
            0.15,
            8
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "c9e98138-5e39-4252-a001-c68e95ee30ff",
          "cacheHitRate": 0.8252155773265162,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 34,
            "p90": 22,
            "p95": 15,
            "p99": 6.86
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            0.54,
            0.11,
            6.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "c0a8a518-6ee4-4160-9f15-5f7c4dff633f",
          "cacheHitRate": 0.9407227317779465,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 49,
            "p90": 38,
            "p95": 32,
            "p99": 20
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.54,
            0.117,
            6.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "9dc2f681-3df0-4f3c-b8f4-5fb564629c5b",
          "cacheHitRate": 0.9593160127423633,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 56,
            "p90": 42,
            "p95": 33,
            "p99": 18
          }
        },
        {
          "provider": "Thinking Machines",
          "tag": "thinkingmachines/fp4",
          "tier": null,
          "rates": [
            0.65,
            0.08,
            8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "0614b2fd-2c10-4eb0-82ba-fed39ee89196",
          "cacheHitRate": 0.9476512770055404,
          "streamCancellation": false,
          "throughput": {
            "p50": 138,
            "p75": 111,
            "p90": 72,
            "p95": 54,
            "p99": 42
          }
        },
        {
          "provider": "Nex AGI",
          "tag": "nex-agi/mxfp4",
          "tier": null,
          "rates": [
            0.65,
            0.2,
            8
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "22a5f649-fc8e-4e41-87cb-9fb43c637eef",
          "cacheHitRate": 0.9306205617587878,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 92,
            "p90": 70,
            "p95": 57.6,
            "p99": 30
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.7,
            0.13,
            8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "23363b6e-be0a-4791-a053-3f43d3df7e97",
          "cacheHitRate": 0.9400463685758315,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 50,
            "p90": 35,
            "p95": 27,
            "p99": 14
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            1,
            0.1,
            5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "8e01fcc9-c58a-4ea4-a2cc-9b3bc68ecc4f",
          "cacheHitRate": 0.7890639972551634,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 64,
            "p90": 51,
            "p95": 43,
            "p99": 24.97
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            1.062,
            0.131,
            6.87
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "55900d51-3ed1-4f16-b2d6-c0a74c98d37b",
          "cacheHitRate": 0.860158982215701,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 64,
            "p90": 38.5,
            "p95": 27,
            "p99": 12
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            1.2,
            0.05,
            8.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "68e8eb89-66c8-46e2-9159-20668b9b6b09",
          "cacheHitRate": 0.9133337568099829,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 44,
            "p90": 41,
            "p95": 37,
            "p99": 25.72
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us/spot",
          "tier": null,
          "rates": [
            1.25,
            0.125,
            6.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "277e4e9d-ed22-4ffd-89e9-7c5661dd8175",
          "cacheHitRate": 0.7619294650357233,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 40,
            "p90": 25,
            "p95": 18,
            "p99": 7
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            8
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ebc840ab-8c6a-4b8f-96cd-82b3fb2694c9",
          "cacheHitRate": 0.9341636770489298,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 80,
            "p90": 61,
            "p95": 50,
            "p99": 31
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4",
          "tier": null,
          "rates": [
            1.41,
            0.141,
            7.087
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ceab21e5-5131-48d2-8fd6-9edb3a069383",
          "cacheHitRate": 0.9190379303686831,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 69,
            "p90": 59,
            "p95": 51,
            "p99": 34
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4/us",
          "tier": null,
          "rates": [
            1.41,
            0.141,
            7.087
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "bed5b2b6-f15f-42c3-ab5f-6c1d2a8e0aaf",
          "cacheHitRate": 0.9124567049943214,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 69,
            "p90": 60,
            "p95": 52,
            "p99": 35
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/prime",
          "tier": "priority",
          "rates": [
            1.5,
            0.2,
            8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "53d7a711-e02f-4492-87b6-5bc5636d90b3",
          "cacheHitRate": 0.8626958691361021,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 39.75,
            "p90": 25,
            "p95": 18,
            "p99": 5.87
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/fast",
          "tier": "priority",
          "rates": [
            1.6,
            0.16,
            8
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "061e7517-9eb1-41e9-a289-ad7c61bbd615",
          "cacheHitRate": 0.9361676960423093,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 79,
            "p90": 59,
            "p95": 47,
            "p99": 29
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4/eu",
          "tier": null,
          "rates": [
            1.65,
            0.165,
            8.25
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "794610a5-a6fa-4723-afbf-052f3d54a0c4",
          "cacheHitRate": 0.9372784185460311,
          "streamCancellation": false,
          "throughput": {
            "p50": 126,
            "p75": 97,
            "p90": 74,
            "p95": 59,
            "p99": 35
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4",
          "tier": null,
          "rates": [
            1.65,
            0.165,
            8.25
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "5887e06d-10f1-424b-b440-496442340075",
          "cacheHitRate": 0.9237081111262304,
          "streamCancellation": false,
          "throughput": {
            "p50": 154,
            "p75": 123,
            "p90": 92.6,
            "p95": 63.9,
            "p99": 38.41
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            1.7,
            0.17,
            8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "712e92eb-deda-4b89-9124-128af11f1f9b",
          "cacheHitRate": 0.9230425135262602,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 72.5,
            "p90": 54,
            "p95": 44.5,
            "p99": 27.1
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            1.75,
            0.18,
            10
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "1160e104-612a-4807-9219-81401c7c5ae0",
          "cacheHitRate": 0.11724967080780901,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 62,
            "p90": 44,
            "p95": 35,
            "p99": 21
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            1.8,
            0.18,
            9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ef01e5c5-7f65-433b-9df6-9add8b075889",
          "cacheHitRate": 0.9565155998599003,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 54,
            "p90": 41,
            "p95": 32,
            "p99": 17
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16",
          "tier": null,
          "rates": [
            1.9,
            0.19,
            9.5
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "4198da12-ea7b-4d51-a112-07b13729507c",
          "cacheHitRate": 0.9400313967169734,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 46,
            "p90": 35,
            "p95": 32,
            "p99": 25
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            1.9,
            0.19,
            9.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3ff5bd90-861a-4aa0-9685-9af317fee05b",
          "cacheHitRate": 0.9502850668043079,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 87,
            "p90": 53,
            "p95": 38,
            "p99": 17
          }
        },
        {
          "provider": "Tenstorrent",
          "tag": "tenstorrent/fp8",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "98a67452-06a1-46dc-b912-5d6cb77d7aec",
          "cacheHitRate": 0.47726053227495635,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 52,
            "p90": 38,
            "p95": 29.9,
            "p99": 13
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/mxfp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "8cc41b3b-2eff-4533-88a6-7931601b8177",
          "cacheHitRate": 0.5851145989901159,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 29,
            "p90": 21,
            "p95": 16,
            "p99": 9
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            2,
            0.25,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7037c65f-7342-44c8-b489-2723293a675f",
          "cacheHitRate": 0.9662750183721177,
          "streamCancellation": false,
          "throughput": {
            "p50": 125,
            "p75": 82,
            "p90": 45.2,
            "p95": 26,
            "p99": 5
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "59fb47ec-bf0a-4e8a-a325-7553b7bef89d",
          "cacheHitRate": 0.8921756158300881,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 63,
            "p90": 39.3,
            "p95": 29,
            "p99": 14
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "65c23e19-6e6b-4882-9399-5891175e03b0",
          "cacheHitRate": 0.8760734372352244,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 46,
            "p90": 37,
            "p95": 30.6,
            "p99": 18
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2327dc5f-daf6-4106-b4bd-0633037f93c7",
          "cacheHitRate": 0.7292768445719022,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 47,
            "p90": 26,
            "p95": 19,
            "p99": 12
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f5726dff-29bd-4045-a059-f63ad113e103",
          "cacheHitRate": 0.8830874428575282,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 68,
            "p90": 47,
            "p95": 38,
            "p99": 24
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/mxfp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "42406f15-f64c-4bae-95b7-d03877cfff58",
          "cacheHitRate": 0.9495219524520061,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 73,
            "p90": 48,
            "p95": 35,
            "p99": 20
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a6afd09a-9ad2-455b-ad2a-a17989a55537",
          "cacheHitRate": 0.9713985815206071,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 63,
            "p90": 47,
            "p95": 40,
            "p99": 29
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "753f440c-69e2-44ec-8919-e0699d3d81ef",
          "cacheHitRate": 0.9516143098863086,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 34,
            "p90": 25,
            "p95": 21,
            "p99": 15
          }
        },
        {
          "provider": "Moonshot AI",
          "tag": "moonshotai/mxfp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            10
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "a3fafaac-f097-4ef1-86b3-842854dad5c6",
          "cacheHitRate": 0.9216274848944631,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 26,
            "p90": 22,
            "p95": 19,
            "p99": 14
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.21,
            5.6
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "4889efe8-e336-4e5f-896c-b1d06cb65657",
          "cacheHitRate": 0.9541563449678621,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 72,
            "p90": 59,
            "p95": 48,
            "p99": 27
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.21,
            5.6
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ff212546-d734-444e-807e-119081f55d7b",
          "cacheHitRate": 0.9622777459354315,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 79,
            "p90": 62,
            "p95": 51,
            "p99": 34
          }
        },
        {
          "provider": "Azure",
          "tag": "azure",
          "tier": null,
          "rates": [
            2.3,
            0.23,
            11.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "659eb4fe-c206-43b3-9e4a-dafcc42a18ac",
          "cacheHitRate": 0.7001392923346442,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 59,
            "p90": 31,
            "p95": 18,
            "p99": 10
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            2.3,
            0.23,
            11.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "aa4952b2-82c8-4903-bb9b-3d6dfb69ce11",
          "cacheHitRate": 0.6654246081096961,
          "streamCancellation": false,
          "throughput": {
            "p50": 32.5,
            "p75": 24,
            "p90": 17,
            "p95": 13.3,
            "p99": 5.52
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4",
          "tier": null,
          "rates": [
            2.411,
            0.24,
            12.054
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e22f144a-bc42-4bd9-a90d-98048c552b2b",
          "cacheHitRate": 0.968738759712513,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 104,
            "p90": 86,
            "p95": 72,
            "p99": 41.19
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us",
          "tier": null,
          "rates": [
            2.5,
            0.25,
            12.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f7540d30-333c-460f-b45a-78c5421cdcc6",
          "cacheHitRate": 0.6069817947194346,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 50,
            "p90": 37,
            "p95": 32,
            "p99": 24
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/mxfp4",
          "tier": null,
          "rates": [
            2.7,
            0.27,
            13.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "8b7a3366-17b2-46e1-8332-56cc82dde9f1",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 43,
            "p90": 34.5,
            "p95": 30,
            "p99": 19
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4/fast",
          "tier": "priority",
          "rates": [
            3.59,
            0.239,
            16.946
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "aac3e2a5-7624-4690-8406-fa243f2a774c",
          "cacheHitRate": 0.9629719380496736,
          "streamCancellation": true,
          "throughput": {
            "p50": 142.5,
            "p75": 109,
            "p90": 96,
            "p95": 84,
            "p99": 35.1
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-2",
          "tier": null,
          "rates": [
            4,
            0.2,
            20
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "028de55e-30d1-4574-b655-9239cb1329e6",
          "cacheHitRate": 0.9064906809990868,
          "streamCancellation": false,
          "throughput": {
            "p50": 166,
            "p75": 143,
            "p90": 124,
            "p95": 96.45,
            "p99": 61.81
          },
          "write": 5
        },
        {
          "provider": "Moonshot AI",
          "tag": "moonshotai/highspeed",
          "tier": "priority",
          "rates": [
            4,
            0.2,
            20
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "da2df19f-c004-433f-a41f-2c6ecd346f5e",
          "cacheHitRate": 0.9241014396953275,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 53,
            "p90": 32,
            "p95": 26,
            "p99": 16.7
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-1",
          "tier": null,
          "rates": [
            4.4,
            0.22,
            22
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "5e042a92-6830-4507-84a4-9e1c6f113b90",
          "cacheHitRate": 0.7873726935513381,
          "streamCancellation": false,
          "throughput": {
            "p50": 150.5,
            "p75": 123.75,
            "p90": 81.3,
            "p95": 70.2,
            "p99": 45.28
          },
          "write": 5.5
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/prime",
          "tier": "priority",
          "rates": [
            4.6,
            0.23,
            23
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "5eda388a-b3d8-4675-b373-f29d82e6d6f8",
          "cacheHitRate": 0.18311055478564084,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 29,
            "p90": 21.6,
            "p95": 17.8,
            "p99": 11.16
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/ultrafast",
          "tier": "ultrafast",
          "rates": [
            5,
            0.5,
            25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "121225c8-92b6-4795-9ef1-69f25b3a3462",
          "cacheHitRate": 0.6013602457218078,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 92,
            "p90": 56,
            "p95": 42,
            "p99": 20.18
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-5-flash",
      "name": "Mistral 5 Flash",
      "rank": 7,
      "volume": "3.54T",
      "endpoints": [
        {
          "provider": "Mistral",
          "tag": "mistral/contributor",
          "tier": null,
          "rates": [
            0.084,
            0.01,
            0.24
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "fbb6b99a-d7a4-4d05-a7cb-33ececb7b61f",
          "cacheHitRate": 0.9597275057605851,
          "streamCancellation": false,
          "throughput": {
            "p50": 153,
            "p75": 103,
            "p90": 61,
            "p95": 45,
            "p99": 25.78
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/zdr",
          "tier": null,
          "rates": [
            0.105,
            0.0125,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1c20bfc7-3647-43ec-817a-0ad5ce5b2884",
          "cacheHitRate": 0.9476265495822802,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 108,
            "p90": 76,
            "p95": 61,
            "p99": 34
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 8,
      "volume": "3.3T",
      "endpoints": [
        {
          "provider": "Nvidia",
          "tag": "nvidia",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": -2,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "ff554746-2f23-41b4-a264-94ee70f62cc3",
          "cacheHitRate": 0.8481298088158271,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 70,
            "p90": 38,
            "p95": 21,
            "p99": 4
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 9,
      "volume": "2.6T",
      "endpoints": [
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4",
          "tier": null,
          "rates": [
            0.09,
            0.009,
            0.38
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "91436691-a227-435b-8af4-2d1484cf7952",
          "cacheHitRate": 0.8664079080079978,
          "streamCancellation": false,
          "throughput": {
            "p50": 110,
            "p75": 89,
            "p90": 68,
            "p95": 55,
            "p99": 18.63
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.09,
            0.0075,
            0.45
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "c23050de-e072-4c61-81a5-df71513dd477",
          "cacheHitRate": 0.8650383459857361,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 77,
            "p90": 29,
            "p95": 13,
            "p99": 4.5
          }
        },
        {
          "provider": "Venice",
          "tag": "venice",
          "tier": null,
          "rates": [
            0.0975,
            0.00975,
            0.39
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1ff00035-a428-4bae-94b0-ed47a6cd0105",
          "cacheHitRate": 0.9064000184783498,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 151,
            "p90": 103,
            "p95": 77,
            "p99": 26
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "0a7eec19-891c-42db-b438-391771aa3116",
          "cacheHitRate": 0.897062661705607,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 91,
            "p90": 73,
            "p95": 58,
            "p99": 31
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e669e886-8ead-486b-bf03-61465c15dfb4",
          "cacheHitRate": 0.11183778691051133,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 72,
            "p90": 56,
            "p95": 41,
            "p99": 21
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "365202e3-301c-4dfc-9301-53f5f68829d0",
          "cacheHitRate": 0.9289391878061048,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 74,
            "p90": 51,
            "p95": 41,
            "p99": 27
          }
        },
        {
          "provider": "SambaNova",
          "tag": "sambanova",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3d61bda3-5251-4a1c-9605-3979447cbbc0",
          "cacheHitRate": 0.6183177709041315,
          "streamCancellation": false,
          "throughput": {
            "p50": 145,
            "p75": 100,
            "p90": 61,
            "p95": 46,
            "p99": 35.8
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c6e051f7-8cb8-453b-9833-5dd708b8a48f",
          "cacheHitRate": 0.8972278898597363,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 131,
            "p90": 72,
            "p95": 47,
            "p99": 17
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4/us",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4ea7752e-fcf8-4725-b282-b7d87434971d",
          "cacheHitRate": 0.2982977274596259,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 96,
            "p90": 80.4,
            "p95": 63,
            "p99": 52.54
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "50179d31-3430-4e07-913a-e3171ef11851",
          "cacheHitRate": 0.9237701226371239,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 116,
            "p90": 78,
            "p95": 50.7,
            "p99": 18
          }
        },
        {
          "provider": "Minimax",
          "tag": "minimax",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "24b59984-feca-418b-9b78-5e6d4a39724c",
          "cacheHitRate": 0.9129970498352665,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 77,
            "p90": 50,
            "p95": 38,
            "p99": 24
          },
          "schedule": [
            {
              "rates": [
                0.075,
                0.0075,
                0.3
              ],
              "utc_start": 1500,
              "utc_end": 100
            },
            {
              "rates": [
                0.15,
                0.015,
                0.6
              ],
              "utc_start": 100,
              "utc_end": 1500
            }
          ]
        }
      ]
    },
    {
      "id": "qwen/qwen4-35b-a3b",
      "name": "Qwen4 35B A3B",
      "rank": 10,
      "volume": "2.27T",
      "endpoints": [
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.02,
            null,
            0.15
          ],
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4b3cff29-3fdb-48e6-802d-04ed4bf8e0ec",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 37,
            "p90": 29,
            "p95": 26,
            "p99": 19
          }
        },
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/int4",
          "tier": null,
          "rates": [
            0.024,
            0.0012,
            0.144
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "logs",
          "endpointId": "905e779c-8c47-49bb-8b02-46bb36d22265",
          "cacheHitRate": 0.45990197222163043,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 87,
            "p90": 65,
            "p95": 52,
            "p99": 31
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/fp8",
          "tier": null,
          "rates": [
            0.03,
            0.003,
            0.18
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "79cbcdf6-4a55-4c6a-9ad9-3c4b640e177b",
          "cacheHitRate": 0.7445718896605492,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 116,
            "p90": 94,
            "p95": 80,
            "p99": 55
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.03,
            0.0015,
            0.18
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "35b1b7cb-218b-4cce-8822-1a6ef4ff4de3",
          "cacheHitRate": 0.8692153019894664,
          "streamCancellation": false,
          "throughput": {
            "p50": 233,
            "p75": 163,
            "p90": 120,
            "p95": 97,
            "p99": 59.91
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp8",
          "tier": null,
          "rates": [
            0.04,
            0.003,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "5d09f3a9-f658-4a33-888f-41ec2ae14a65",
          "cacheHitRate": 0.9134316052837055,
          "streamCancellation": false,
          "throughput": {
            "p50": 188,
            "p75": 107,
            "p90": 73,
            "p95": 53,
            "p99": 30
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/bf16",
          "tier": null,
          "rates": [
            0.045,
            0.00225,
            0.27
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "4329bf90-c579-4bc5-a43a-54e4859dcce5",
          "cacheHitRate": 0.7301113842213075,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 31,
            "p90": 24,
            "p95": 19,
            "p99": 11
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.048,
            0.0024,
            0.288
          ],
          "status": -5,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e827a3d3-d7e1-4c7c-8e67-6a698ddfa8ff",
          "cacheHitRate": 0.645947767727621,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 74,
            "p90": 56,
            "p95": 47,
            "p99": 31
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.0015,
            0.1
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3cb24ce7-74a1-4b71-966f-1124ed9941c9",
          "cacheHitRate": 0.8711749647045192,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 58,
            "p90": 46,
            "p95": 40,
            "p99": 23
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.35
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "3084e9b7-c975-46af-bcea-204dcbe70f03",
          "cacheHitRate": 0.0004016089000053024,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 49,
            "p90": 38,
            "p95": 33,
            "p99": 27
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/bf16",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": -5,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "9044fd8f-2db9-4357-93d6-6dbdaf2eda9e",
          "cacheHitRate": 0.4102962053571655,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 121,
            "p90": 77,
            "p95": 54,
            "p99": 34
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8a740586-fe1a-4ac8-8892-d03b96503ac8",
          "cacheHitRate": 0.7993545774233665,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 41,
            "p90": 33,
            "p95": 30,
            "p99": 24
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ab9ccaa8-7c80-4ab4-8528-43d77a6fd5af",
          "cacheHitRate": 0.8125141561959414,
          "streamCancellation": false,
          "throughput": {
            "p50": 203,
            "p75": 142.5,
            "p90": 100,
            "p95": 78,
            "p99": 45
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "452bc4e8-f33c-407e-a162-20523f680ff7",
          "cacheHitRate": 0.6079901654305011,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 63,
            "p90": 52,
            "p95": 45.2,
            "p99": 31
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "72bf1c7d-957f-40bd-b842-eab0c497e3c7",
          "cacheHitRate": 0.005384409674281402,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 97,
            "p90": 69,
            "p95": 58,
            "p99": 43
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "77890af5-d2ae-4804-8985-a506d18a9cef",
          "cacheHitRate": 0.47411594367923204,
          "streamCancellation": false,
          "throughput": {
            "p50": 70,
            "p75": 54,
            "p90": 42,
            "p95": 34,
            "p99": 18
          },
          "write": 0.075
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.37
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "7aff2353-cdb0-408c-bc0e-6a3512d9ca63",
          "cacheHitRate": 0.7516080084506277,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 49,
            "p90": 34,
            "p95": 29,
            "p99": 18
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.12,
            0.006,
            0.72
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "d48fb675-c45c-4de4-b3de-ae551944d267",
          "cacheHitRate": 0.6047843061556218,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 110.5,
            "p90": 71.2,
            "p95": 62.1,
            "p99": 51.22
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "rank": 11,
      "volume": "1.9T",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.0774,
            0.0765,
            1.554
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a809e106-5f12-4333-ab6b-64d1e4f1d76a",
          "cacheHitRate": 0.8325076318481409,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 93,
            "p90": 79,
            "p95": 68,
            "p99": 44
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            0.19,
            0.19,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "21452c02-0c70-4fcc-8e93-73f1eeab8f52",
          "cacheHitRate": 0.8537940692714157,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 90,
            "p90": 59.4,
            "p95": 35.6,
            "p99": 28.04
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/fp4",
          "tier": null,
          "rates": [
            0.1987,
            0.1976,
            1.554
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fdba52ce-2d94-467b-91c6-a331910f8c27",
          "cacheHitRate": 0.8729860616097966,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 90,
            "p90": 77,
            "p95": 66,
            "p99": 45
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.336,
            0.089,
            1.96
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "1061ce74-29d3-48aa-9023-6cd65a1f4fef",
          "cacheHitRate": 0.7946971776786284,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 49,
            "p90": 36,
            "p95": 29,
            "p99": 18
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.336,
            0.089,
            1.96
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "11786268-f727-4553-928a-5b0d8033b513",
          "cacheHitRate": 0.7636141795608656,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 50,
            "p90": 38,
            "p95": 31,
            "p99": 20
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot/flex",
          "tier": "flex",
          "rates": [
            0.35,
            0.065,
            1.1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "6b46a471-7fb8-43f2-a108-67e55932a737",
          "cacheHitRate": 0.859787195407073,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 57,
            "p90": 48,
            "p95": 44,
            "p99": 36.9
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/flex",
          "tier": "flex",
          "rates": [
            0.45,
            0.1,
            2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4c23bc82-64b0-4e34-a7d5-9af1e5331dc6",
          "cacheHitRate": 0.8683523638420482,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 50,
            "p90": 37.1,
            "p95": 31,
            "p99": 17.81
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.45,
            0,
            2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a243c90a-4976-4c24-81cb-0370f9232eb3",
          "cacheHitRate": 0.9027650408331366,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 73,
            "p90": 64,
            "p95": 59,
            "p99": 45.91
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp4",
          "tier": null,
          "rates": [
            0.5,
            0.03,
            1.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "db1d9c2a-3d1f-4bef-bf64-45d60f886cfc",
          "cacheHitRate": 0.8395580047246157,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 29,
            "p90": 16,
            "p95": 12,
            "p99": 9
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/nvfp4",
          "tier": null,
          "rates": [
            0.5,
            0.1,
            3.5
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "c478ed38-0e42-4666-a9fd-e6362d9766da",
          "cacheHitRate": 0.8991585072455499,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 109,
            "p90": 90,
            "p95": 79,
            "p99": 40.91
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4/eu",
          "tier": null,
          "rates": [
            0.54,
            0.081,
            2.1
          ],
          "status": -5,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "c7b3d21f-8b3b-41a0-b6a4-8e39d2fe0ea2",
          "cacheHitRate": 0.6791920008967379,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 41,
            "p90": 31,
            "p95": 26,
            "p99": 18
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4",
          "tier": null,
          "rates": [
            0.54,
            0.081,
            2.1
          ],
          "status": -5,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "8e3f9342-ac3d-4b19-91d5-054c580ee622",
          "cacheHitRate": 0.663096195404728,
          "streamCancellation": false,
          "throughput": {
            "p50": 53.5,
            "p75": 40,
            "p90": 28,
            "p95": 23,
            "p99": 14
          }
        },
        {
          "provider": "Decart",
          "tag": "decart/fp4",
          "tier": null,
          "rates": [
            0.56,
            0.1,
            1.79
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4d67d501-6f88-4519-b572-320d1e451f9d",
          "cacheHitRate": 0.9334175099629555,
          "streamCancellation": false,
          "throughput": {
            "p50": 132,
            "p75": 105,
            "p90": 80,
            "p95": 66,
            "p99": 42
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.5625,
            0.125,
            2.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "b711bea7-3994-4935-873d-fb845bd40c00",
          "cacheHitRate": 0.9311066809511361,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 51,
            "p90": 40.4,
            "p95": 31,
            "p99": 16
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.6,
            0.1,
            1.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "ad891376-6279-4fcd-8ffe-e1407c9fdadc",
          "cacheHitRate": 0.9266852745801005,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 82,
            "p90": 65,
            "p95": 54,
            "p99": 36.62
          }
        },
        {
          "provider": "Tenstorrent",
          "tag": "tenstorrent/fp8",
          "tier": null,
          "rates": [
            0.6,
            0.14,
            2.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "27282490-4d6e-49c8-98d5-8f2263cd117f",
          "cacheHitRate": 0.8759409506696125,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 70,
            "p90": 63,
            "p95": 49,
            "p99": 22
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.6,
            0.14,
            2.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fcd269ed-cf26-4492-a7de-57bb66d6b3ea",
          "cacheHitRate": 0.8524024946414474,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 76,
            "p90": 67,
            "p95": 58,
            "p99": 28.43
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.7,
            0.13,
            1.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "7d50c92d-ca51-47f3-8466-74d82615076d",
          "cacheHitRate": 0.6867518647310403,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 74,
            "p90": 55,
            "p95": 47,
            "p99": 34
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/flex",
          "tier": "flex",
          "rates": [
            0.7,
            0.13,
            2.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "79b19118-e3b3-4aec-b090-f6d4777769f6",
          "cacheHitRate": 0.9633613851771934,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 51,
            "p90": 44,
            "p95": 40,
            "p99": 27.21
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4/us",
          "tier": null,
          "rates": [
            0.75,
            0.075,
            2.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a96f1bd6-4ca5-4ba5-9861-0b9fcd0bc17e",
          "cacheHitRate": 0.7359197995946569,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 77,
            "p90": 63,
            "p95": 56,
            "p99": 42
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.75,
            0.075,
            2.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f9ad8b7a-d7b2-430d-a4e3-ae523c91c6a5",
          "cacheHitRate": 0.2251266229933341,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 65,
            "p90": 57.7,
            "p95": 52,
            "p99": 41.02
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/nvfp4",
          "tier": null,
          "rates": [
            0.75,
            0.19,
            3
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "134f37a4-eff5-4253-a848-c47799458db7",
          "cacheHitRate": 0.8768679457992224,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 103,
            "p90": 92,
            "p95": 86,
            "p99": 68.76
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/us",
          "tier": null,
          "rates": [
            0.75,
            0.12,
            3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8f1461f3-3ed1-444e-998d-b5c43a5c5ae7",
          "cacheHitRate": 0.8561943055179698,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 61,
            "p90": 53,
            "p95": 46,
            "p99": 34
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.75,
            0.15,
            3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d99be598-65f7-4ff0-9c18-92be7290f06e",
          "cacheHitRate": 0.7069061855210497,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 92,
            "p90": 76,
            "p95": 67,
            "p99": 46.91
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.91,
            0.169,
            2.86
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "09738197-8512-443b-bdda-03cfddd58fb9",
          "cacheHitRate": 0.9924395894452182,
          "streamCancellation": true,
          "throughput": {
            "p50": 129.5,
            "p75": 74,
            "p90": 46,
            "p95": 38,
            "p99": 23
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us/spot",
          "tier": null,
          "rates": [
            1.05,
            0.195,
            3.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9d8c9267-a64b-464d-8ceb-67875739fc6e",
          "cacheHitRate": 0.8844743197517265,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 105,
            "p90": 92,
            "p95": 84,
            "p99": 51
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp8",
          "tier": null,
          "rates": [
            1.05,
            0.168,
            4.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "e75b6aa4-e55e-418d-88cf-b638ba4d0ab2",
          "cacheHitRate": 0.6864507511320451,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 64,
            "p90": 55.2,
            "p95": 53.1,
            "p99": 49.62
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4/us",
          "tier": null,
          "rates": [
            1.078,
            0.1078,
            3.388
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5e1c1e2e-7a35-4a5a-b406-0a68a100a4b8",
          "cacheHitRate": 0.9609984972700086,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 81,
            "p90": 51,
            "p95": 42,
            "p99": 19.9
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            1.078,
            0.1078,
            3.388
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "98b6133d-ac3d-4d5c-856f-593d9d5fbaa0",
          "cacheHitRate": 0.9850844501343374,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 59,
            "p90": 42.6,
            "p95": 34.2,
            "p99": 30.12
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/contributor",
          "tier": null,
          "rates": [
            1.12,
            0.112,
            3.52
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "train",
          "endpointId": "5cb095e2-b555-42bb-b413-77ab8fe02c57",
          "cacheHitRate": 0.4029931829732051,
          "streamCancellation": false,
          "throughput": {
            "p50": 76,
            "p75": 64,
            "p90": 48,
            "p95": 36,
            "p99": 17.15
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            1.19,
            0.238,
            3.74
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "726a4847-fff4-47e6-926d-f0ad8c970f9c",
          "cacheHitRate": 0.8027582852911173,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 33,
            "p90": 24,
            "p95": 16,
            "p99": 7
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            1.26,
            0.234,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "647ef611-8c3c-4ceb-80e3-1ced53f97444",
          "cacheHitRate": 0.8235741032983517,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 92,
            "p90": 83,
            "p95": 76,
            "p99": 64.13
          }
        },
        {
          "provider": "SambaNova",
          "tag": "sambanova",
          "tier": null,
          "rates": [
            1.4,
            0.07,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "7597ff18-b922-4a8b-afdf-1cfe97d986e3",
          "cacheHitRate": 0.2436167387791325,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 50,
            "p90": 38,
            "p95": 32,
            "p99": 20
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/zdr",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "0efcf3da-b4cd-4f92-9ab9-e1fe3d666108",
          "cacheHitRate": 0.3982195196316613,
          "streamCancellation": false,
          "throughput": {
            "p50": 124,
            "p75": 88,
            "p90": 69.6,
            "p95": 54.2,
            "p99": 35.88
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp4",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "14352c48-92c0-4e0f-b73a-dcafd16057bf",
          "cacheHitRate": 0.29177397434907804,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 122,
            "p90": 104,
            "p95": 92,
            "p99": 67.91
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "0ed0cc5a-aec4-4f60-b0d5-baef3b6a87f4",
          "cacheHitRate": 0.9597241170007245,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 92,
            "p90": 79,
            "p95": 74,
            "p99": 61
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3f8e9e83-5afe-4d89-8b50-295596798350",
          "cacheHitRate": 0.9495580833406336,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 78,
            "p90": 61,
            "p95": 55.25,
            "p99": 33.25
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "235a0f49-0546-4324-a5f1-e4f21d824302",
          "cacheHitRate": 0.5402947628740974,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 128,
            "p90": 112,
            "p95": 102,
            "p99": 83.22
          }
        },
        {
          "provider": "Z.AI",
          "tag": "z-ai/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "db975786-e7f6-4838-9e56-3e0b77f1bdc2",
          "cacheHitRate": 0.8546445214706833,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 46,
            "p90": 33.4,
            "p95": 24,
            "p99": 13
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/nvfp4",
          "tier": null,
          "rates": [
            1.54,
            0.154,
            4.84
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "8d1d52b9-bf8e-4537-965e-46eba83fd1de",
          "cacheHitRate": 0.29658347536206314,
          "streamCancellation": false,
          "throughput": {
            "p50": 147,
            "p75": 128,
            "p90": 110.2,
            "p95": 98.6,
            "p99": 61.72
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            1.575,
            0.2925,
            4.95
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "75de0972-1f60-4b1c-b2f3-5d18113ed54d",
          "cacheHitRate": 0.9230329478934902,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 91,
            "p90": 75,
            "p95": 70,
            "p99": 55.64
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us/fast",
          "tier": "priority",
          "rates": [
            1.617,
            0.1617,
            5.082
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a8f798b5-02d2-4271-81cf-d44b073aeab0",
          "cacheHitRate": 0.9086587481502012,
          "streamCancellation": true,
          "throughput": {
            "p50": 234,
            "p75": 201.5,
            "p90": 167,
            "p95": 129.1,
            "p99": 60.42
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            1.617,
            0.1617,
            5.082
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1d1b0387-30bf-4b5a-a438-c232ebfc6b2c",
          "cacheHitRate": 0.7946583770192864,
          "streamCancellation": true,
          "throughput": {
            "p50": 209,
            "p75": 165,
            "p90": 131,
            "p95": 103.7,
            "p99": 52.87
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-1",
          "tier": null,
          "rates": [
            1.68,
            0.312,
            5.28
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "72e21902-3a27-4603-80b4-8e498c436474",
          "cacheHitRate": 0.8920736017105739,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 82.5,
            "p90": 54.5,
            "p95": 47.75,
            "p99": 22.75
          },
          "write": 2.1
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/prime",
          "tier": "priority",
          "rates": [
            1.68,
            0.336,
            5.28
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "49171932-b2e3-4df4-80f9-53eadd830db9",
          "cacheHitRate": 0.7333684639629339,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 38.5,
            "p90": 29,
            "p95": 26,
            "p99": 21
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.26,
            6.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "6525e7bb-8248-47fc-a3fd-ea750187fdf8",
          "cacheHitRate": 0.6104669053077333,
          "streamCancellation": true,
          "throughput": {
            "p50": 196,
            "p75": 149,
            "p90": 122.5,
            "p95": 111.75,
            "p99": 87.25
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.39,
            6.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2389eed6-6f28-41ce-aa04-4633a4532648",
          "cacheHitRate": 0.19701288165178862,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 97,
            "p90": 74,
            "p95": 59,
            "p99": 30
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "rank": 12,
      "volume": "1.78T",
      "endpoints": [
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.014,
            0.14
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "bcaeaab6-017d-410f-9fbb-1e48e5667e25",
          "cacheHitRate": 0.6757700316758022,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 68,
            "p90": 50,
            "p95": 41,
            "p99": 26
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.072,
            0.0144,
            0.144
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "2aa0d47a-c862-4825-b5ae-647e6551bd80",
          "cacheHitRate": 0.5706353987024398,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 81,
            "p90": 54,
            "p95": 44,
            "p99": 32
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.0826,
            0.01652,
            0.1652
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "13515b01-fed6-4afb-a382-ca3b4d7d7b8b",
          "cacheHitRate": 0.6683151802391885,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 66,
            "p90": 47,
            "p95": 40,
            "p99": 27
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.09,
            0.018,
            0.18
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "934a69f9-bd54-474b-beca-24560f721e12",
          "cacheHitRate": 0.622349525360562,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 115,
            "p90": 90,
            "p95": 77,
            "p99": 52
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.13,
            0.028,
            0.28
          ],
          "status": -2,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "e0ed4c27-3f53-4928-bbee-2948494ec1f0",
          "cacheHitRate": 0.9098975163825085,
          "streamCancellation": false,
          "throughput": {
            "p50": 27,
            "p75": 22,
            "p90": 16,
            "p95": 11,
            "p99": 5.12
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.135,
            0.027,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "6f98ee37-bfe4-4953-94f5-4601905adabc",
          "cacheHitRate": 0.6064649313968877,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 112,
            "p90": 88,
            "p95": 73,
            "p99": 49.91
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.028,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "fa22fe84-7ea9-49b0-a8eb-4d87ede9de31",
          "streamCancellation": true
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.07,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "e0865465-6069-4c7b-af2b-cc4d8f7fc617",
          "cacheHitRate": 0.35673829926841794,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 82,
            "p90": 59,
            "p95": 48,
            "p99": 29
          }
        },
        {
          "provider": "Azure",
          "tag": "azure/us",
          "tier": null,
          "rates": [
            0.21,
            0.031,
            0.56
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f371f6c3-f895-4fed-be39-7549dec64dbd",
          "cacheHitRate": 0.6568686655277324,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 83,
            "p90": 62.3,
            "p95": 51.15,
            "p99": 32
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 13,
      "volume": "1.44T",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.0458,
            0.035,
            0.27
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "7ff39bf4-2128-455b-b2b5-42e48371865e",
          "cacheHitRate": 0.8041223762743627,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 88,
            "p90": 67,
            "p95": 56,
            "p99": 30.91
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.048,
            0.012,
            0.144
          ],
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "b8dd64fa-0427-4e72-9a66-3c348e4acc75",
          "cacheHitRate": 0.5788917775264002,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 26,
            "p90": 9,
            "p95": 4,
            "p99": 2
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.015,
            0.18
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "cbfecbd7-9a18-45ea-bcd1-fabaa868db5c",
          "cacheHitRate": 0.723342582605464,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 103,
            "p90": 80,
            "p95": 68,
            "p99": 46.91
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.015,
            0.18
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c1980fff-0a72-4bce-8d62-a7d3fc582200",
          "cacheHitRate": 0.5506300230660821,
          "streamCancellation": true,
          "throughput": {
            "p50": 151,
            "p75": 129,
            "p90": 104,
            "p95": 88,
            "p99": 65
          }
        },
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.08,
            0.035,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8c159387-cf23-4595-970c-589478abda17",
          "cacheHitRate": 0.7491703182565373,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 112,
            "p90": 88,
            "p95": 74,
            "p99": 41
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.09,
            0.018,
            0.22
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "910ade11-3882-4308-afc5-f199ecb6e026",
          "cacheHitRate": 0.8634408141093372,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 47,
            "p90": 37,
            "p95": 29.75,
            "p99": 18.7
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.09,
            0.0225,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "6adda83c-1b10-42e2-a4af-708cbc1a29f6",
          "cacheHitRate": 0.7692718905031549,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 100,
            "p90": 80,
            "p95": 69,
            "p99": 50
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            0.13,
            0.028,
            0.26
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "47a93b18-a9c6-485b-9a47-2afb6ca790dc",
          "cacheHitRate": 0.6227942875074318,
          "streamCancellation": true,
          "throughput": {
            "p50": 299,
            "p75": 234,
            "p90": 180,
            "p95": 148,
            "p99": 98.04
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp32",
          "tier": null,
          "rates": [
            0.13,
            0.028,
            0.26
          ],
          "status": 0,
          "quantization": "fp32",
          "privacy": "private",
          "endpointId": "ceaae883-4cba-45dd-b986-5cd0e6bf06af",
          "cacheHitRate": 0.592687242464695,
          "streamCancellation": true,
          "throughput": {
            "p50": 280.5,
            "p75": 189.25,
            "p90": 129.3,
            "p95": 105,
            "p99": 77.15
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.132,
            0.0042,
            0.396
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "d880a270-04ff-479c-b312-6246c0f985b0",
          "cacheHitRate": 0.892691547545806,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 56,
            "p90": 38,
            "p95": 30,
            "p99": 21
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4/us",
          "tier": null,
          "rates": [
            0.14,
            0.05,
            0.14
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4e9cfcd4-df93-4197-886a-1f3dfd56485a",
          "cacheHitRate": 0.5933701456383147,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 117,
            "p90": 90,
            "p95": 75.55,
            "p99": 52
          }
        },
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.14,
            0.05,
            0.14
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "57c1bfab-049c-4d6a-ab34-ac1007a6043b",
          "cacheHitRate": 0.5589864159318731,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 117,
            "p90": 82,
            "p95": 68,
            "p99": 48
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/fast",
          "tier": null,
          "rates": [
            0.14,
            0.135,
            0.23
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "4d5286fc-8f37-40c2-a518-e1ae100d45fc",
          "cacheHitRate": 0.523347251217493,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 81,
            "p90": 63,
            "p95": 52,
            "p99": 33
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.05,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3dc8bdba-8bee-42b8-9c9e-0d295c28e385",
          "cacheHitRate": 0.8127521320007102,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 152,
            "p90": 127,
            "p95": 111,
            "p99": 69
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/us",
          "tier": null,
          "rates": [
            0.15,
            0.042,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "7ea04f8c-6dd4-48b6-826a-6c36b3c5e631",
          "cacheHitRate": 0.3119436940110225,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 42,
            "p90": 30,
            "p95": 27,
            "p99": 19
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.042,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5c1818a9-3b96-4418-b539-c1a28648f14d",
          "cacheHitRate": 0.3136838804645894,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 42,
            "p90": 31,
            "p95": 27,
            "p99": 19
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.22,
            0.028,
            0.66
          ],
          "status": -2,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "e48f3cc5-cecd-4095-99e2-297f51f36d7b",
          "cacheHitRate": 0.6333598793812789,
          "streamCancellation": false,
          "throughput": {
            "p50": 17,
            "p75": 14,
            "p90": 12,
            "p95": 10,
            "p99": 8
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.352,
            0.0352,
            1.056
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "f098dac5-389b-4ba6-baa1-327d1c2f73a6",
          "cacheHitRate": 0.8817400964476574,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 50,
            "p90": 35,
            "p95": 30.25,
            "p99": 19.6
          },
          "schedule": [
            {
              "rates": [
                0.176,
                0.0176,
                0.528
              ],
              "utc_days": [
                "saturday",
                "sunday"
              ]
            },
            {
              "rates": [
                0.176,
                0.0176,
                0.528
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 0,
              "utc_end": 100
            },
            {
              "rates": [
                0.352,
                0.0352,
                1.056
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 100,
              "utc_end": 400
            },
            {
              "rates": [
                0.176,
                0.0176,
                0.528
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 400,
              "utc_end": 600
            },
            {
              "rates": [
                0.352,
                0.0352,
                1.056
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 600,
              "utc_end": 1000
            },
            {
              "rates": [
                0.176,
                0.0176,
                0.528
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 1000,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/us-east-1",
          "tier": null,
          "rates": [
            0.374,
            0.0374,
            1.122
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "7c625951-5a90-46e0-a2ba-c14b9fda1bed",
          "cacheHitRate": 0.5239473987727524,
          "streamCancellation": false,
          "throughput": {
            "p50": 151.5,
            "p75": 81.75,
            "p90": 65,
            "p95": 57,
            "p99": 44.19
          },
          "schedule": [
            {
              "rates": [
                0.187,
                0.0187,
                0.561
              ],
              "utc_days": [
                "saturday",
                "sunday"
              ]
            },
            {
              "rates": [
                0.187,
                0.0187,
                0.561
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 0,
              "utc_end": 100
            },
            {
              "rates": [
                0.374,
                0.0374,
                1.122
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 100,
              "utc_end": 400
            },
            {
              "rates": [
                0.187,
                0.0187,
                0.561
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 400,
              "utc_end": 600
            },
            {
              "rates": [
                0.374,
                0.0374,
                1.122
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 600,
              "utc_end": 1000
            },
            {
              "rates": [
                0.187,
                0.0187,
                0.561
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 1000,
              "utc_end": 0
            }
          ]
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 14,
      "volume": "1.26T",
      "endpoints": [
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.0014,
            0.14
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "5a4f83c9-eb01-4268-a607-eaf6d5ce435a",
          "cacheHitRate": 0.8619200826089535,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 84,
            "p90": 43,
            "p95": 32,
            "p99": 20
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.0028,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8f1a1d4b-adc8-465f-860a-4dc2aad88765",
          "cacheHitRate": 0.8731331486590838,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 62,
            "p90": 36,
            "p95": 25,
            "p99": 12
          }
        },
        {
          "provider": "Xiaomi",
          "tag": "xiaomi/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.0028,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6f7ea660-c5e2-492e-8a39-ec254953b3ae",
          "cacheHitRate": 0.9222531179794967,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 24,
            "p90": 19,
            "p95": 17,
            "p99": 11
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.25,
            0.05,
            0.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "db2974fc-c652-453b-a8b2-35e2d63de966",
          "cacheHitRate": 0.5684309665288161,
          "streamCancellation": true,
          "throughput": {
            "p50": 206,
            "p75": 124.25,
            "p90": 93,
            "p95": 84.25,
            "p99": 41.35
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-5-nano",
      "name": "Mistral 5 Nano",
      "rank": 15,
      "volume": "1.16T",
      "endpoints": [
        {
          "provider": "Mistral",
          "tag": "mistral/contributor",
          "tier": null,
          "rates": [
            0.042,
            0.005,
            0.12
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "f2be07e3-bce1-4620-a250-dc6ca72ec32e",
          "cacheHitRate": 0.9481214836286997,
          "streamCancellation": false,
          "throughput": {
            "p50": 281,
            "p75": 247,
            "p90": 159,
            "p95": 112,
            "p99": 43.06
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/zdr",
          "tier": null,
          "rates": [
            0.0525,
            0.00625,
            0.15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "fe4fdb39-c8d2-43dd-be19-d8b2070f51db",
          "cacheHitRate": 0.9825141195923554,
          "streamCancellation": false,
          "throughput": {
            "p50": 192,
            "p75": 125,
            "p90": 75,
            "p95": 55.55,
            "p99": 34
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.4",
      "name": "GLM 5.4",
      "rank": 16,
      "volume": "958B",
      "endpoints": [
        {
          "provider": "Thinking Machines",
          "tag": "thinkingmachines/fp4",
          "tier": null,
          "rates": [
            0.24,
            0.24,
            2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "b7aab050-3b7f-4a4f-af50-06721273c04d",
          "cacheHitRate": 0.7296308787877892,
          "streamCancellation": false,
          "throughput": {
            "p50": 156,
            "p75": 140,
            "p90": 120,
            "p95": 101.9,
            "p99": 69
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4/us",
          "tier": null,
          "rates": [
            0.9,
            0.19,
            2.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "64eed52b-2558-4979-aee8-1d07e51efbdf",
          "cacheHitRate": 0.6436052778871574,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 96,
            "p90": 65,
            "p95": 48,
            "p99": 28
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.9,
            0.19,
            2.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "db9c0548-506e-49a6-b935-fbe36c96066a",
          "cacheHitRate": 0.8046221292508172,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 98,
            "p90": 66.5,
            "p95": 51.5,
            "p99": 24
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp8",
          "tier": null,
          "rates": [
            1.08,
            0.18,
            3.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "bb7265c4-f20b-4146-ab29-8bf7131bbd51",
          "cacheHitRate": 0.9451703666677027,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 81,
            "p90": 60,
            "p95": 49,
            "p99": 27
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/nvfp4",
          "tier": null,
          "rates": [
            1.12,
            0.22,
            0.9
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "6ccf0d6c-559f-4813-aba5-0fbd46b73809",
          "cacheHitRate": 0.9301951677865954,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 132,
            "p90": 101,
            "p95": 85,
            "p99": 55
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            1.12,
            0.208,
            3.52
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "8796e500-0c7f-4917-8d63-02058d20d219",
          "cacheHitRate": 0.7371485469096324,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 115,
            "p90": 103,
            "p95": 80.9,
            "p99": 50
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            1.19,
            0.221,
            3.74
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8defcecc-eab7-444a-aa37-988f4e69f154",
          "cacheHitRate": 0.8654024267011221,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 49,
            "p90": 39.4,
            "p95": 36,
            "p99": 32.54
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli",
          "tier": null,
          "rates": [
            1.19,
            0.221,
            3.74
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1cf6e159-9c68-461d-9268-94f8e952eb83",
          "cacheHitRate": 0.8666503754810592,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 145,
            "p90": 106.9,
            "p95": 90,
            "p99": 68.99
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            1.2,
            0.22,
            4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "0efcb236-1462-45fe-941f-bc02aa138f90",
          "cacheHitRate": 0.8031771507384088,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 123,
            "p90": 89.2,
            "p95": 73.6,
            "p99": 40.08
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            1.2,
            0.22,
            4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "7b358d5d-d7eb-47f4-aacf-6efdb5d4a69f",
          "cacheHitRate": 0.9139257025079071,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 122,
            "p90": 93.7,
            "p95": 78,
            "p99": 49.97
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/fp8",
          "tier": null,
          "rates": [
            1.2,
            0.22,
            4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c6a82e29-aa70-44ee-8575-4839826efd1a",
          "cacheHitRate": 0.8420051309449431,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 113,
            "p90": 86,
            "p95": 63,
            "p99": 34.92
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
          "tier": null,
          "rates": [
            1.2,
            0.22,
            4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "40eaf7ec-bfa6-4701-a8a9-37ecaec09d71",
          "cacheHitRate": 0.9619909809000611,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 113,
            "p90": 82,
            "p95": 58.7,
            "p99": 23.94
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect",
          "tier": null,
          "rates": [
            1.2,
            0.22,
            4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "664b4428-d815-4dfa-ba83-c2b700c56f44",
          "cacheHitRate": 0.8995595559013891,
          "streamCancellation": false,
          "throughput": {
            "p50": 158,
            "p75": 98,
            "p90": 52,
            "p95": 41,
            "p99": 26
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            1.39,
            0.5,
            6.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "71cc7b5a-0cca-472e-8503-863575a86fc4",
          "cacheHitRate": 0.9701519679133634,
          "streamCancellation": false,
          "throughput": {
            "p50": 221,
            "p75": 130,
            "p90": 64,
            "p95": 39,
            "p99": 21.06
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4",
          "tier": null,
          "rates": [
            1.4,
            0.25998,
            4.4
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "91ecfd02-a837-433a-8bf0-05ccdfa1f981",
          "cacheHitRate": 0.9137913498666469,
          "streamCancellation": false,
          "throughput": {
            "p50": 127,
            "p75": 91,
            "p90": 62.9,
            "p95": 46,
            "p99": 21
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "258e200b-1225-4a1f-a049-4627be8c6ec9",
          "cacheHitRate": 0.8455404047029028,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 71,
            "p90": 45,
            "p95": 24,
            "p99": 16.1
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4b98c201-093a-47a9-a155-0b93ef3699cc",
          "cacheHitRate": 0.8260288658849118,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 87,
            "p90": 20,
            "p95": 11,
            "p99": 5.72
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/global",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c5ff5cf5-7c97-4d03-bac5-3d11a4bd8711",
          "cacheHitRate": 0.9327362860536341,
          "streamCancellation": false,
          "throughput": {
            "p50": 65,
            "p75": 40.5,
            "p90": 25,
            "p95": 20,
            "p99": 14
          },
          "write": 1.75
        },
        {
          "provider": "Mistral",
          "tag": "mistral/nvfp4",
          "tier": null,
          "rates": [
            1.4,
            0.18,
            4.4
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "e539e830-21ea-40f5-a70b-5e91710fd562",
          "cacheHitRate": 0.6352251486819874,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 67,
            "p90": 52,
            "p95": 40.1,
            "p99": 18.82
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3f8a30e7-d586-4c6c-aaf8-11bb2f975c56",
          "cacheHitRate": 0.9252682397479437,
          "streamCancellation": true,
          "throughput": {
            "p50": 258,
            "p75": 197,
            "p90": 140,
            "p95": 106,
            "p99": 49.91
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9a22e9a6-c12a-4ddd-9b78-2ef5201f52b3",
          "cacheHitRate": 0.8276106388058329,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 73,
            "p90": 50.7,
            "p95": 47,
            "p99": 37.67
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.18,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "92191d35-9898-4e31-8faa-b5fa718edf4c",
          "cacheHitRate": 0.9227555421453778,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 47,
            "p90": 38,
            "p95": 29.1,
            "p99": 21.42
          }
        },
        {
          "provider": "Z.AI",
          "tag": "z-ai/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "5ac144e0-3528-46a2-ae77-3f5c74699590",
          "cacheHitRate": 0.9396709697680893,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 45,
            "p90": 31,
            "p95": 24,
            "p99": 16
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4/eu",
          "tier": null,
          "rates": [
            1.54,
            0.285978,
            4.84
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "8a9dfe70-8675-4ed1-a880-640d2f608417",
          "cacheHitRate": 0.8687315169398881,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 87.5,
            "p90": 57,
            "p95": 49,
            "p99": 23
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us",
          "tier": null,
          "rates": [
            1.54,
            0.286,
            4.84
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "da61d400-d5f6-4487-a34e-a2be414be42c",
          "cacheHitRate": 0.962703977811011,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 40,
            "p90": 31,
            "p95": 28,
            "p99": 21.64
          },
          "write": 1.925
        },
        {
          "provider": "Morph",
          "tag": "morph/fast",
          "tier": "priority",
          "rates": [
            1.6,
            0.24,
            5
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "99de9fb0-f5a4-4feb-8c98-1c845474fa19",
          "cacheHitRate": 0.9435638628815898,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 128,
            "p90": 90.1,
            "p95": 71.05,
            "p99": 24.42
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            1.61,
            0.322,
            5.06
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "9df3a97b-2519-44ae-8f78-f2fa9b1ee0c9",
          "cacheHitRate": 0.0041888852729047845,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 40,
            "p90": 32,
            "p95": 27,
            "p99": 15
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 17,
      "volume": "747B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.087,
            0.044,
            0.146
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ea26af86-c836-47ea-a693-ec01e27aa096",
          "cacheHitRate": 0.2967303652732925,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 75,
            "p90": 60,
            "p95": 50,
            "p99": 32
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.095,
            0.05605,
            0.29
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "5a7d69c8-0cb3-4b4b-995d-c711e42bd42e",
          "cacheHitRate": 0.6044382868886421,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 48,
            "p90": 35,
            "p95": 31.1,
            "p99": 17
          }
        },
        {
          "provider": "KT",
          "tag": "kt/nvfp4",
          "tier": null,
          "rates": [
            0.1,
            0.095,
            0.34
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "3e3da00f-bda9-4758-9b95-0743c3b8c727",
          "cacheHitRate": 0.22432841425582078,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 81,
            "p90": 52,
            "p95": 35,
            "p99": 12
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.1,
            0.34
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a3bb7748-8088-4463-a894-4b19c64045bd",
          "cacheHitRate": 0.30415475934901126,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 68,
            "p90": 59,
            "p95": 50,
            "p99": 28
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.108,
            0.09,
            0.324
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "84596ce3-1854-4df2-8f97-313a717a505f",
          "cacheHitRate": 0.01601827871946576,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 23,
            "p90": 21,
            "p95": 19,
            "p99": 14
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
          "tier": null,
          "rates": [
            0.1105,
            0.05525,
            0.323
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "7692f6d7-787f-48f8-9a86-6a462ea69786",
          "cacheHitRate": 0.42148644827319137,
          "streamCancellation": false,
          "throughput": {
            "p50": 114,
            "p75": 79,
            "p90": 54,
            "p95": 40,
            "p99": 19
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.125,
            0.075,
            0.34
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "2865d685-c39a-4884-8e64-968d7e398872",
          "cacheHitRate": 0.31765093484419493,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 53,
            "p90": 32,
            "p95": 22,
            "p99": 10
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.125,
            0.075,
            0.34
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "bb363372-c31e-44ce-b876-9f32cb4b169f",
          "cacheHitRate": 0.3321889334515401,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 71,
            "p90": 50,
            "p95": 38,
            "p99": 22
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/turbo",
          "tier": "priority",
          "rates": [
            0.135,
            0.075,
            0.51
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "0178c93a-f177-44c9-8873-ac815d9ac7fe",
          "cacheHitRate": 0.4324750302362173,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 67,
            "p90": 49,
            "p95": 40,
            "p99": 22
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-2",
          "tier": null,
          "rates": [
            0.14,
            null,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "41c054e1-f5bc-49c0-bab4-913090c281f0",
          "cacheHitRate": 0.26566912370078954,
          "streamCancellation": false,
          "throughput": {
            "p50": 130,
            "p75": 108,
            "p90": 85,
            "p95": 70,
            "p99": 44
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe",
          "tier": null,
          "rates": [
            0.14,
            0.14,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "443b1870-80be-434d-81f5-919b8d44d17e",
          "cacheHitRate": 0.7998271617031287,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 40,
            "p90": 29,
            "p95": 23,
            "p99": 16.64
          }
        },
        {
          "provider": "Friendli",
          "tag": "friendli",
          "tier": null,
          "rates": [
            0.14,
            null,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "5f39227d-1f41-4e5f-858f-5798bfb80e5e",
          "cacheHitRate": 0.10519050866992066,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 83,
            "p90": 62,
            "p95": 50,
            "p99": 30
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.06,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "9d4644e9-a5e5-41f4-b810-d75f484d2c24",
          "cacheHitRate": 0.4287907621168154,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 44,
            "p90": 33,
            "p95": 27,
            "p99": 18
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.16,
            null,
            0.32
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "424ae6be-ab06-4823-826f-a8c89a59f598",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 24,
            "p90": 17,
            "p95": 14,
            "p99": 9
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.1,
            0.335
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "8b9e3e85-af7e-4dd0-b873-93a26b7ee195",
          "cacheHitRate": 0.5563873891851084,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 47,
            "p90": 39.4,
            "p95": 35.2,
            "p99": 27
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.2,
            null,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4149ab03-3b69-45a0-b94c-6c253b8641a1",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 19,
            "p90": 16,
            "p95": 14,
            "p99": 11
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            0.2,
            0.1,
            0.55
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "fdfd3588-eceb-4498-ba3d-cc25d18b8e88",
          "cacheHitRate": 0.3278493836665961,
          "streamCancellation": false,
          "throughput": {
            "p50": 124,
            "p75": 58,
            "p90": 27,
            "p95": 17,
            "p99": 7
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.3,
            null,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "986bb35d-836c-407a-b6e6-7a6d7ec9e682",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 35,
            "p90": 23,
            "p95": 18,
            "p99": 12
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            0.34,
            0.1,
            0.1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "69779263-75b9-49dd-ae98-7da89f4d9bae",
          "cacheHitRate": 0.53792965681509,
          "streamCancellation": true,
          "throughput": {
            "p50": 197,
            "p75": 126,
            "p90": 87,
            "p95": 71,
            "p99": 43
          }
        },
        {
          "provider": "SambaNova",
          "tag": "sambanova",
          "tier": null,
          "rates": [
            0.38,
            null,
            1.15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ad20736d-3f92-4cff-8034-294555a8f6a6",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 26,
            "p75": 13,
            "p90": 7,
            "p95": 5,
            "p99": 3
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.75,
            0.25,
            1
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "5cbbae78-c69d-4a66-94b4-159975f8634c",
          "cacheHitRate": 0.007711027993781556,
          "streamCancellation": false,
          "throughput": {
            "p50": 32,
            "p75": 18,
            "p90": 11,
            "p95": 8,
            "p99": 5
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 18,
      "volume": "675B",
      "endpoints": [
        {
          "provider": "Inworld",
          "tag": "inworld/us",
          "tier": null,
          "rates": [
            0.3655,
            0.00306,
            0.7395
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "56ee5111-03a3-4efa-b776-e6db7c0ffd4d",
          "cacheHitRate": 0.8712493257242112,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
            "p75": 40,
            "p90": 29,
            "p95": 24,
            "p99": 13
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.387,
            0.0032,
            0.783
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "2605413e-4a82-494f-ba65-d75f37ac3f11",
          "cacheHitRate": 0.7645022941547664,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 40,
            "p90": 28,
            "p95": 20,
            "p99": 8
          }
        },
        {
          "provider": "Xiaomi",
          "tag": "xiaomi/fp8",
          "tier": null,
          "rates": [
            0.435,
            0.0036,
            0.87
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "4354fc36-b8ab-4ced-aa8c-0efb6b4523f1",
          "cacheHitRate": 0.8438602186462001,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 27,
            "p90": 23,
            "p95": 20,
            "p99": 13
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/fp8",
          "tier": null,
          "rates": [
            0.792,
            0.0072,
            1.584
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "88c54a5a-ef06-404a-9445-9f998779850e",
          "cacheHitRate": 0.9028200451554538,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 58,
            "p90": 41,
            "p95": 31.75,
            "p99": 19
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 19,
      "volume": "602B",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            0.77,
            0.274,
            4.3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "9469918e-687e-4536-ad5e-cff40023919c",
          "cacheHitRate": 0.7762707052011102,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 55,
            "p90": 44,
            "p95": 37,
            "p99": 24
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.9,
            0.0873,
            2.6
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ad29d296-177b-42da-8d62-dd507d9ec1be",
          "cacheHitRate": 0.8077872575738112,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 56,
            "p90": 44,
            "p95": 37,
            "p99": 24
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            1.04,
            0.08,
            2.08
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "14acca78-ab55-4cb7-9886-89b36739b35f",
          "cacheHitRate": 0.7972540027641841,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 31,
            "p90": 22,
            "p95": 17,
            "p99": 9
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp8",
          "tier": null,
          "rates": [
            1.05,
            0.043,
            3.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8c1a21b1-037c-4f76-a5b4-63929a2c1af5",
          "cacheHitRate": 0.7897211355027117,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 45,
            "p90": 36,
            "p95": 32,
            "p99": 26
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            1.1616,
            0.11616,
            3.4848
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "e719d276-b080-47ee-ae4f-63ed656a0b7a",
          "cacheHitRate": 0.8573253838167569,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 31,
            "p90": 26,
            "p95": 24,
            "p99": 18.16
          },
          "schedule": [
            {
              "rates": [
                0.5808,
                0.05808,
                1.7424
              ],
              "utc_days": [
                "saturday",
                "sunday"
              ]
            },
            {
              "rates": [
                0.5808,
                0.05808,
                1.7424
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 0,
              "utc_end": 100
            },
            {
              "rates": [
                1.1616,
                0.11616,
                3.4848
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 100,
              "utc_end": 400
            },
            {
              "rates": [
                0.5808,
                0.05808,
                1.7424
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 400,
              "utc_end": 600
            },
            {
              "rates": [
                1.1616,
                0.11616,
                3.4848
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 600,
              "utc_end": 1000
            },
            {
              "rates": [
                0.5808,
                0.05808,
                1.7424
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 1000,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            1.27,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "15560c07-2edc-40a6-b5ee-30819e66728a",
          "cacheHitRate": 0.688379799615284,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 61,
            "p90": 49,
            "p95": 39,
            "p99": 18
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            1.3,
            0.1,
            2.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a69687f5-7209-4d1d-b4d6-50a9939aa5ce",
          "cacheHitRate": 0.5311903852605951,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 38,
            "p90": 31.2,
            "p95": 20.4,
            "p99": 11.92
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
          "tier": null,
          "rates": [
            1.32,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a582f90b-b040-4c5d-b2df-d8e1aef70783",
          "cacheHitRate": 0.9051762909891211,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 72,
            "p90": 56,
            "p95": 44,
            "p99": 19
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            1.32,
            0.132,
            3.96
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "03770ab0-c9ed-45b5-9240-e2e7a2f72825",
          "cacheHitRate": 0.5447480364952763,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 61,
            "p90": 54,
            "p95": 47,
            "p99": 35
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/us-east-1",
          "tier": null,
          "rates": [
            1.32,
            0.132,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "11516d7f-b9d3-4852-bd07-c509e86d84d5",
          "cacheHitRate": 0.8076866284112595,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 34,
            "p90": 31,
            "p95": 28.65,
            "p99": 24.53
          },
          "schedule": [
            {
              "rates": [
                0.66,
                0.066,
                1.98
              ],
              "utc_days": [
                "saturday",
                "sunday"
              ]
            },
            {
              "rates": [
                0.66,
                0.066,
                1.98
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 0,
              "utc_end": 100
            },
            {
              "rates": [
                1.32,
                0.132,
                3.96
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 100,
              "utc_end": 400
            },
            {
              "rates": [
                0.66,
                0.066,
                1.98
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 400,
              "utc_end": 600
            },
            {
              "rates": [
                1.32,
                0.132,
                3.96
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 600,
              "utc_end": 1000
            },
            {
              "rates": [
                0.66,
                0.066,
                1.98
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 1000,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            1.32,
            0.042,
            3.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "a040a5d7-5f1a-416e-bc79-f4b86d692ba5",
          "cacheHitRate": 0.7022989656899702,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 40,
            "p90": 37,
            "p95": 34,
            "p99": 26
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            1.32,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "487a0ef9-ddaa-4d3d-b882-7912daa08555",
          "cacheHitRate": 0.8689903402013257,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 55,
            "p90": 44,
            "p95": 39.4,
            "p99": 17.94
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            1.32,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "928ab2e9-a85f-427f-adcb-15b2394c70d5",
          "cacheHitRate": 0.8436272458045352,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 59,
            "p90": 47,
            "p95": 40,
            "p99": 20
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            1.32,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "65367950-3b6c-4abd-9cb0-d553a47de6d9",
          "cacheHitRate": 0.7553162751200558,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 42,
            "p90": 33,
            "p95": 24,
            "p99": 5
          }
        },
        {
          "provider": "DeepSeek",
          "tag": "deepseek",
          "tier": null,
          "rates": [
            1.32,
            0.044,
            3.96
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "3b1b0465-08e5-4144-9b29-24eb9e7d572d",
          "cacheHitRate": 0.8021473859968431,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 38,
            "p90": 27,
            "p95": 25,
            "p99": 21
          },
          "schedule": [
            {
              "rates": [
                0.66,
                0.022,
                1.98
              ],
              "utc_days": [
                "saturday",
                "sunday"
              ]
            },
            {
              "rates": [
                0.66,
                0.022,
                1.98
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 0,
              "utc_end": 100
            },
            {
              "rates": [
                1.32,
                0.044,
                3.96
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 100,
              "utc_end": 400
            },
            {
              "rates": [
                0.66,
                0.022,
                1.98
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 400,
              "utc_end": 600
            },
            {
              "rates": [
                1.32,
                0.044,
                3.96
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 600,
              "utc_end": 1000
            },
            {
              "rates": [
                0.66,
                0.022,
                1.98
              ],
              "utc_days": [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday"
              ],
              "utc_start": 1000,
              "utc_end": 0
            }
          ]
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            1.95,
            0.15,
            3.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "86d7e4e1-4a9d-4531-be99-f984331abab8",
          "cacheHitRate": 0.6898604396732875,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 25,
            "p90": 18.4,
            "p95": 14,
            "p99": 8.84
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            1.98,
            0.066,
            5.94
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "421043ac-2ac1-4a2a-a48f-3a70246e0430",
          "cacheHitRate": 0.5045725145971462,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 66,
            "p90": 56,
            "p95": 49,
            "p99": 34
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 20,
      "volume": "588B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.15,
            0.015,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "05f7ae8d-5a6b-4ad0-98f0-6761bf580ada",
          "cacheHitRate": 0.7824309361302084,
          "streamCancellation": false,
          "throughput": {
            "p50": 167,
            "p75": 119,
            "p90": 90,
            "p95": 77,
            "p99": 57.66
          }
        },
        {
          "provider": "Cerebras",
          "tag": "cerebras/fp16",
          "tier": null,
          "rates": [
            0.19,
            null,
            1.5
          ],
          "status": 0,
          "quantization": "fp16",
          "privacy": "private",
          "endpointId": "fa6e64a0-6b05-4808-933a-8db04d7da5dc",
          "cacheHitRate": 0.5645023712227132,
          "streamCancellation": true,
          "throughput": {
            "p50": 455,
            "p75": 355,
            "p90": 288.8,
            "p95": 253,
            "p99": 194.4
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/nvfp4",
          "tier": null,
          "rates": [
            0.3,
            0.029,
            1
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "4a4305e1-8d48-4207-9384-5562a1488a1b",
          "cacheHitRate": 0.7419255718098295,
          "streamCancellation": true,
          "throughput": {
            "p50": 308,
            "p75": 234,
            "p90": 168,
            "p95": 139,
            "p99": 83
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c7eef6cf-a760-4fda-9c6b-5a146dfbc545",
          "cacheHitRate": 0.823494069897388,
          "streamCancellation": true,
          "throughput": {
            "p50": 298,
            "p75": 166,
            "p90": 100.6,
            "p95": 77,
            "p99": 54.26
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d80232b4-9ac7-4ef0-a71d-88ee51eea13a",
          "cacheHitRate": 0.9778231207937502,
          "streamCancellation": true,
          "throughput": {
            "p50": 250,
            "p75": 188,
            "p90": 117,
            "p95": 87,
            "p99": 50
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "29930655-05ea-4bc8-a502-eb178f39df3f",
          "cacheHitRate": 0.9193529859017195,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 37,
            "p90": 15,
            "p95": 12,
            "p99": 9
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.3,
            0.06,
            1
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "20d97dcb-e388-4982-898f-6093d42edc1b",
          "cacheHitRate": 0.74917777569968,
          "streamCancellation": false,
          "throughput": {
            "p50": 188,
            "p75": 141.5,
            "p90": 108,
            "p95": 94,
            "p99": 56.3
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "bbdb95c2-f953-450c-b1f3-318e8d2f27ac",
          "cacheHitRate": 0.8556689307132614,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 79,
            "p90": 61,
            "p95": 51,
            "p99": 33
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f3ffa6f6-7ad5-4e52-b474-180aa53e9c62",
          "cacheHitRate": 0.7604749658160541,
          "streamCancellation": false,
          "throughput": {
            "p50": 177,
            "p75": 125,
            "p90": 81,
            "p95": 66.5,
            "p99": 45.1
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/nvfp4",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "2ecd9d9a-0149-4973-895f-e83ebb873f27",
          "cacheHitRate": 0.8971235478263043,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 146,
            "p90": 119,
            "p95": 79.6,
            "p99": 32.12
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.3,
            0.03,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "bd577d0d-95e5-4587-847b-1d7b8f42f7ba",
          "cacheHitRate": 0.9246052994585156,
          "streamCancellation": true,
          "throughput": {
            "p50": 386,
            "p75": 300,
            "p90": 218.6,
            "p95": 171,
            "p99": 105
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.3,
            0.0001,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "08ab65a7-9311-4af8-91c9-572b78619d03",
          "cacheHitRate": 0.7468181970069749,
          "streamCancellation": true,
          "throughput": {
            "p50": 218.5,
            "p75": 128,
            "p90": 86,
            "p95": 71,
            "p99": 47.29
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 21,
      "volume": "578B",
      "endpoints": [
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            0.035,
            0.0015,
            0.1405
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2b68ff72-a5cb-490f-b412-d3cc290e0251",
          "cacheHitRate": 0.8263925542036799,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 70,
            "p90": 52,
            "p95": 45,
            "p99": 32
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.039,
            0.00205,
            0.1435
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "eabea08a-4a7f-4627-b987-7b45d5a46904",
          "cacheHitRate": 0.4557570407459456,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 42,
            "p90": 27,
            "p95": 22,
            "p99": 14
          }
        },
        {
          "provider": "Pearl Research",
          "tag": "pearl-research/fp8",
          "tier": null,
          "rates": [
            0.05,
            0.003,
            0.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "e08918e1-8080-441e-975f-c104a6d45a4b",
          "cacheHitRate": 0.8846116325739148,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 60,
            "p90": 45,
            "p95": 38,
            "p99": 24
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.07,
            0.003,
            0.281
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1a4770db-a3a3-4d0e-813c-b5629907b015",
          "cacheHitRate": 0.4646643588237353,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 75,
            "p90": 61,
            "p95": 54.85,
            "p99": 42.54
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.003,
            0.281
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8dee4320-32c8-4df8-93ba-34bcd2918058",
          "cacheHitRate": 0.5314210173606997,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 79,
            "p90": 64,
            "p95": 55,
            "p99": 39
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 22,
      "volume": "566B",
      "endpoints": [
        {
          "provider": "Nvidia",
          "tag": "nvidia/nvfp4",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "train",
          "endpointId": "022e8198-179c-47a3-a359-9147cb1b8909",
          "cacheHitRate": 0.7826981009354363,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 52,
            "p90": 34,
            "p95": 23,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3:free",
      "name": "GLM 5.3 (free)",
      "rank": 23,
      "volume": "554B",
      "endpoints": [
        {
          "provider": "Decart",
          "tag": "decart/fp4",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "0632e4fd-14c2-4c2a-ab3e-432288ace080",
          "cacheHitRate": 0.6983409196223339,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 17,
            "p90": 9,
            "p95": 7,
            "p99": 4
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 24,
      "volume": "544B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/int4",
          "tier": null,
          "rates": [
            0.032878,
            0.009225,
            0.120553
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "logs",
          "endpointId": "0e9b72a2-e1eb-45bd-adc5-81f0f31e185f",
          "cacheHitRate": 0.2623361551070058,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 61,
            "p90": 49,
            "p95": 42,
            "p99": 30.91
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.04,
            0.0108,
            0.146
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "e8770fd7-efc7-4854-828b-19d94bfb45d9",
          "cacheHitRate": 0.459433653435764,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 58,
            "p90": 43,
            "p95": 36,
            "p99": 26
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
          "tier": null,
          "rates": [
            0.0455,
            0.02275,
            0.221
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b7cbc0c6-74bc-4625-846f-36856f5e0394",
          "cacheHitRate": 0.8434123127356393,
          "streamCancellation": false,
          "throughput": {
            "p50": 148,
            "p75": 111,
            "p90": 78,
            "p95": 54,
            "p99": 16
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.046,
            0.023,
            0.167
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "484aa713-3b4b-456a-8586-e666d97114aa",
          "cacheHitRate": 0.006787447995533347,
          "streamCancellation": false,
          "throughput": {
            "p50": 65,
            "p75": 38,
            "p90": 25,
            "p95": 14,
            "p99": 8
          }
        },
        {
          "provider": "Makora",
          "tag": "makora",
          "tier": null,
          "rates": [
            0.06,
            0.021,
            0.22
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a40c0765-b206-48bb-83bd-0be51924144d",
          "cacheHitRate": 0.2524105144797672,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 134,
            "p90": 107,
            "p95": 91,
            "p99": 56
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.03,
            0.26
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c8598ff0-05b9-4d36-ac6c-e2e7b848322a",
          "cacheHitRate": 0.7163751970678117,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 75,
            "p90": 60.1,
            "p95": 53,
            "p99": 42
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.06375,
            0.031875,
            0.19125
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e22ce918-7adb-4e4f-b2e2-c6c5b3066b69",
          "cacheHitRate": 0.39796143618835583,
          "streamCancellation": false,
          "throughput": {
            "p50": 154,
            "p75": 119,
            "p90": 93,
            "p95": 79,
            "p99": 49.91
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            0.07,
            0.046,
            0.24
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "3dd0f39c-eedd-4d04-8757-19e832b42f6f",
          "cacheHitRate": 0.2183184122477057,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 84,
            "p90": 69,
            "p95": 59,
            "p99": 29
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.07,
            null,
            0.34
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "d71c6981-347d-4622-a86b-2c9e5d0f2c6c",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 64,
            "p90": 50,
            "p95": 41,
            "p99": 26
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/nvfp4",
          "tier": null,
          "rates": [
            0.08,
            0.04,
            0.24
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "2b5e9d1b-8de2-46ca-ab82-005b8cf4734b",
          "cacheHitRate": 0.26007822851514345,
          "streamCancellation": false,
          "throughput": {
            "p50": 202,
            "p75": 153,
            "p90": 126,
            "p95": 111.55,
            "p99": 83
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/bf16",
          "tier": null,
          "rates": [
            0.1,
            0.05,
            0.3
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "78d135a1-6256-443f-9222-fbd9915ae306",
          "cacheHitRate": 0.34180267023135075,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 139,
            "p90": 107,
            "p95": 92,
            "p99": 64
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.1,
            0.05,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e2a16fa6-1f65-413e-9ecb-93901089ddb1",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 56,
            "p75": 43.5,
            "p90": 34,
            "p95": 28,
            "p99": 14
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-2",
          "tier": null,
          "rates": [
            0.13,
            null,
            0.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "5d2d5ac5-bf12-4c87-84a2-a3099b575ff1",
          "cacheHitRate": 0.13442119646452888,
          "streamCancellation": false,
          "throughput": {
            "p50": 143,
            "p75": 110,
            "p90": 67,
            "p95": 54.4,
            "p99": 27.85
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/bf16",
          "tier": null,
          "rates": [
            0.13,
            0.05,
            0.4
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "91f05fe1-9a18-4bcf-8cfa-093c369d8cea",
          "cacheHitRate": 0.35258106517179816,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 58,
            "p90": 35,
            "p95": 25,
            "p99": 17
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.05,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "eb382d64-dce1-42d5-b23d-6fefb91948a3",
          "cacheHitRate": 0.12090835606905884,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 50.75,
            "p90": 40,
            "p95": 37,
            "p99": 23.38
          }
        },
        {
          "provider": "Google",
          "tag": "google-vertex/global",
          "tier": null,
          "rates": [
            0.15,
            null,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "safety",
          "endpointId": "f286e714-9e04-4948-8001-3b478b51e1ec",
          "cacheHitRate": 0.44835006937465016,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 31,
            "p90": 25,
            "p95": 22,
            "p99": 13
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 25,
      "volume": "539B",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.065,
            0.055,
            5.2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "109db0e9-3511-468c-9a73-a8128eed7137",
          "cacheHitRate": 0.768612347638462,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 60,
            "p90": 45,
            "p95": 36,
            "p99": 22
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer",
          "tier": null,
          "rates": [
            0.19,
            0.18,
            5.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f63eff9a-3ae9-4bad-9303-ba1709491054",
          "cacheHitRate": 0.7873031281649273,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 60,
            "p90": 45,
            "p95": 36,
            "p99": 22
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/flex",
          "tier": "flex",
          "rates": [
            0.45,
            0.084,
            1.44
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "58d896f7-129c-4687-9f6b-8fe19dba81b8",
          "cacheHitRate": 0.6253276975808041,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 41,
            "p90": 28,
            "p95": 19,
            "p99": 8
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.5625,
            0.105,
            1.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "6260c35a-6fd4-44be-98c0-3c3d4edbb56f",
          "cacheHitRate": 0.5223010778010974,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 50,
            "p90": 33,
            "p95": 23,
            "p99": 10
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.61306,
            0.113854,
            1.92676
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "d3402db2-8df2-4611-8495-9c1c08ebc154",
          "cacheHitRate": 0.905719043202365,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 37,
            "p90": 27,
            "p95": 22,
            "p99": 15
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp4",
          "tier": null,
          "rates": [
            0.62,
            0.14,
            2.42
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "c2317f99-2076-48bf-87aa-2c27ab98f70e",
          "cacheHitRate": 0.4989795489812294,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 131,
            "p90": 71.1,
            "p95": 60,
            "p99": 41
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.651,
            0.13,
            2.046
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "ae3052d2-2dc9-42c7-b7ec-45b3a9c57f7e",
          "cacheHitRate": 0.8619075339628269,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 67,
            "p90": 63,
            "p95": 61,
            "p99": 53
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.7,
            0.105,
            2.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2bb351d3-a495-4291-9a64-662c53c5b113",
          "cacheHitRate": 0.5918040729052843,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 75,
            "p90": 51,
            "p95": 38,
            "p99": 19.5
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.75,
            0.12,
            2.25
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "9ecb2dba-4dd3-43e6-b33f-a984c5a4bd74",
          "cacheHitRate": 0.7416467438206321,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 62,
            "p90": 49,
            "p95": 41,
            "p99": 25
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/priority",
          "tier": "priority",
          "rates": [
            0.8438,
            0.1575,
            2.7
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "05df9019-c427-4841-84e6-b20a20abccbb",
          "cacheHitRate": 0.49243654955405075,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 52,
            "p90": 36,
            "p95": 29.9,
            "p99": 19.57
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/fp8",
          "tier": null,
          "rates": [
            0.966,
            0.1932,
            3.036
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "98eed1d3-8593-4a46-a8a6-c47e8fb2ab0f",
          "cacheHitRate": 0.5501059754046322,
          "streamCancellation": false,
          "throughput": {
            "p50": 102,
            "p75": 81,
            "p90": 61,
            "p95": 57,
            "p99": 39.28
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/us-east-1",
          "tier": null,
          "rates": [
            1.12,
            0.224,
            3.52
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "cf619326-0fce-4c6e-8143-510941e091b0",
          "cacheHitRate": 0.006717308878130699,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 60,
            "p90": 43,
            "p95": 33,
            "p99": 16
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8/us",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "78c8ae59-a960-4a40-bb26-0c94381848c9",
          "cacheHitRate": 0.8711635556936246,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 98,
            "p90": 67.5,
            "p95": 54,
            "p99": 38
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "aaf91835-0c0a-4e0e-8b83-af689c6a2a4e",
          "cacheHitRate": 0.7387517165836883,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 90,
            "p90": 49,
            "p95": 35,
            "p99": 19
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "515ff417-d0f5-4455-9f58-b5a82be6d842",
          "streamCancellation": true
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "cd46df79-a451-442a-8522-77b509c7dd8d",
          "cacheHitRate": 0.8262587316503265,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 74,
            "p90": 58,
            "p95": 47,
            "p99": 29.83
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp4",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8a4a8285-addf-4bb6-87fc-707f6f9eb3c5",
          "cacheHitRate": 0.3628512980748284,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 126,
            "p90": 85,
            "p95": 67.7,
            "p99": 45
          }
        },
        {
          "provider": "Z.AI",
          "tag": "z-ai/fp8",
          "tier": null,
          "rates": [
            1.4,
            0.26,
            4.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "442ea97f-ad5e-40d5-b9a6-66e9e0417dce",
          "cacheHitRate": 0.912354519722227,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 43,
            "p90": 35,
            "p95": 29,
            "p99": 19.18
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.21,
            6.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4c134f42-ca48-4e2b-9668-3b7f118f90ba",
          "cacheHitRate": 0.7298714229982651,
          "streamCancellation": true,
          "throughput": {
            "p50": 207,
            "p75": 170,
            "p90": 135,
            "p95": 117,
            "p99": 86
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            2.1,
            0.21,
            6.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "cec37412-e6c6-4859-8b2c-a3f547f49178",
          "cacheHitRate": 0.39744037528221937,
          "streamCancellation": true,
          "throughput": {
            "p50": 329,
            "p75": 230,
            "p90": 150,
            "p95": 122.5,
            "p99": 76.1
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/fast",
          "tier": "priority",
          "rates": [
            2.31,
            0.462,
            7.26
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "7bd34824-0f4a-4ef4-a9b6-94856b97b491",
          "cacheHitRate": 0.8916482404580188,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 57,
            "p90": 44,
            "p95": 36,
            "p99": 26
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 26,
      "volume": "529B",
      "endpoints": [
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.224,
            0.0448,
            0.88
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "32731525-634b-41b6-a582-5f6a1a95fc9d",
          "cacheHitRate": 0.899092532136319,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 23,
            "p90": 18,
            "p95": 15.9,
            "p99": 6.72
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp4",
          "tier": null,
          "rates": [
            0.23,
            0.05,
            0.96
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "b4c27216-5aed-4eac-ac2e-e3109cc778e7",
          "cacheHitRate": 0.7707604213102984,
          "streamCancellation": true,
          "throughput": {
            "p50": 227,
            "p75": 161,
            "p90": 130,
            "p95": 105,
            "p99": 59.31
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.28,
            0.056,
            1.1
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "b7674b48-d188-4cd1-96af-e7cf9643d3c8",
          "cacheHitRate": 0.8630549107802787,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 37,
            "p90": 23.2,
            "p95": 21,
            "p99": 15.6
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.3,
            0.06,
            1.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "20cc2ca2-c6bd-40f6-8ad9-ad93bc8d20a7",
          "cacheHitRate": 0.8952140711136475,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 73,
            "p90": 54.6,
            "p95": 34.8,
            "p99": 13.48
          }
        },
        {
          "provider": "Minimax",
          "tag": "minimax",
          "tier": null,
          "rates": [
            0.3,
            0.06,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "6851b352-a7e2-45ad-a69e-67ed1208a416",
          "cacheHitRate": 0.9939524270653006,
          "streamCancellation": false,
          "throughput": {
            "p50": 21,
            "p75": 17,
            "p90": 12,
            "p95": 11,
            "p99": 7
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            0.45,
            0.09,
            1.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "03ef79d0-404d-4955-92c8-242957fe371a",
          "cacheHitRate": 0.5928226807255226,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 106,
            "p90": 75.6,
            "p95": 44.6,
            "p99": 32.04
          }
        }
      ]
    },
    {
      "id": "recursive/flint-v1.1:free",
      "name": "Flint 1.1 (free)",
      "rank": 27,
      "volume": "418B",
      "endpoints": [
        {
          "provider": "Recursive",
          "tag": "recursive/bf16",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "logs",
          "endpointId": "2fb348b6-a109-4c32-b54a-5c2305f0413d",
          "cacheHitRate": 0.8032526621124435,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 26,
            "p90": 19,
            "p95": 14,
            "p99": 6
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 28,
      "volume": "414B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/nvfp4",
          "tier": null,
          "rates": [
            0.02475,
            0.01176,
            0.099
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "logs",
          "endpointId": "38496bf2-cd9b-44a3-a49d-fdc850780cef",
          "cacheHitRate": 0.5961382942393826,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 40,
            "p90": 28,
            "p95": 21.7,
            "p99": 9
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.0375,
            0.0075,
            0.15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8bf76872-6b27-4330-a856-b778aaec0143",
          "cacheHitRate": 0.8577276767427854,
          "streamCancellation": false,
          "throughput": {
            "p50": 202,
            "p75": 157,
            "p90": 128,
            "p95": 113,
            "p99": 82.53
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.02838,
            0.24
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "9d9783fc-310e-43aa-a882-4c4455214ca7",
          "cacheHitRate": 0.524999810657322,
          "streamCancellation": true,
          "throughput": {
            "p50": 76.5,
            "p75": 35.75,
            "p90": 24,
            "p95": 19.45,
            "p99": 15.78
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.012,
            0.24
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "d6bf0dca-c496-4e78-8c90-bf0a2f4d8b12",
          "cacheHitRate": 0.44878338680022045,
          "streamCancellation": false,
          "throughput": {
            "p50": 343,
            "p75": 219,
            "p90": 161,
            "p95": 136,
            "p99": 82
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.075,
            0.015,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8fd4a9c9-b25f-489f-b62f-e5df4b274b5f",
          "cacheHitRate": 0.966689991025249,
          "streamCancellation": false,
          "throughput": {
            "p50": 10,
            "p75": 3,
            "p90": 2,
            "p95": 2,
            "p99": 1
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.075,
            0.015,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "57436017-1fca-40fe-a7f0-25e9c4977e2f",
          "cacheHitRate": 0.9411802870241002,
          "streamCancellation": true,
          "throughput": {
            "p50": 217,
            "p75": 169,
            "p90": 115,
            "p95": 85,
            "p99": 49
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/openrouter",
          "tier": null,
          "rates": [
            0.15,
            0.015,
            0.5
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "77c18306-0ac8-4f40-97c4-5914263ef617",
          "cacheHitRate": 0.8916386909200252,
          "streamCancellation": false,
          "throughput": {
            "p50": 256,
            "p75": 226,
            "p90": 183.7,
            "p95": 150,
            "p99": 107.87
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.15,
            0.03,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f0f11365-4a95-4745-8913-6f6ee0711667",
          "cacheHitRate": 0.3959586722356562,
          "streamCancellation": false,
          "throughput": {
            "p50": 304,
            "p75": 216,
            "p90": 126,
            "p95": 79,
            "p99": 43
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 29,
      "volume": "414B",
      "endpoints": [
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.9,
            0.08,
            1.7
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6ee768ff-a2d0-4d3c-8318-0d7ffd338418",
          "cacheHitRate": 0.8450183963656847,
          "streamCancellation": false,
          "throughput": {
            "p50": 15,
            "p75": 11,
            "p90": 9,
            "p95": 8,
            "p99": 7
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            1.04,
            0.08,
            2.08
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "704e044d-eeb4-468d-902d-ac25b913bdb9",
          "cacheHitRate": 0.8191351380502055,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 29,
            "p90": 22,
            "p95": 18,
            "p99": 11
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
          "tier": null,
          "rates": [
            1.3,
            0.1,
            2.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "0afc60f6-51b2-47b7-a813-565de80d81a8",
          "cacheHitRate": 0.9203128970161112,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 71,
            "p90": 51,
            "p95": 40,
            "p99": 21
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            1.3,
            0.1,
            2.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "b78e06e2-7021-47a2-b71e-53534b9ef7e8",
          "cacheHitRate": 0.8148481236504073,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 40,
            "p90": 28,
            "p95": 22,
            "p99": 10.95
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/fp8",
          "tier": null,
          "rates": [
            1.416,
            0.118,
            2.832
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "8cd1049b-ad0c-440b-a5a5-1639856d255d",
          "cacheHitRate": 0.7956067693185332,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 35,
            "p90": 27,
            "p95": 23,
            "p99": 20
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba/us-east-1",
          "tier": null,
          "rates": [
            1.56,
            0.13,
            3.12
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "643784db-707e-46ae-9de6-1a9893b66826",
          "cacheHitRate": 0.8368860461414848,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 71,
            "p90": 53,
            "p95": 44.1,
            "p99": 31.84
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            1.69,
            0.14,
            3.38
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "48f7c1a9-3b0c-4f31-a55b-4650d37e35f3",
          "cacheHitRate": 0.5849551646711417,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 38,
            "p90": 34,
            "p95": 31,
            "p99": 24
          }
        },
        {
          "provider": "Azure",
          "tag": "azure/us",
          "tier": null,
          "rates": [
            1.91,
            0.16,
            3.83
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "6796208c-d124-4f20-b1bd-b27d93dd1d8d",
          "cacheHitRate": 0.7922702013200971,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 31,
            "p90": 16,
            "p95": 12,
            "p99": 7
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            1.95,
            0.15,
            3.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c102b371-8bf2-45bf-85e2-5404566a23d1",
          "cacheHitRate": 0.8113888102084713,
          "streamCancellation": true,
          "throughput": {
            "p50": 33,
            "p75": 26,
            "p90": 20,
            "p95": 17,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo",
      "rank": 30,
      "volume": "374B",
      "endpoints": [
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.0232,
            null,
            0.024
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "6e6d2b74-9300-4395-a7fb-9f70efd96b6e",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 79.5,
            "p75": 59,
            "p90": 46,
            "p95": 40,
            "p99": 32
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.028,
            0.019,
            0.03
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3a7bd110-77e6-43b7-aa15-c18f1f68feb8",
          "cacheHitRate": 0.45151512717147124,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 58,
            "p90": 48,
            "p95": 38,
            "p99": 7
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.029,
            null,
            0.03
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3e0aa374-de51-4cd0-911b-29ae65067e21",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 110,
            "p90": 90,
            "p95": 77,
            "p99": 57
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            0.03,
            0.015,
            0.03
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "afdab6ca-28f0-4398-97a0-e0f6ad4b06b3",
          "cacheHitRate": 0.7424787192588822,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 35,
            "p90": 28,
            "p95": 23,
            "p99": 15
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/int4",
          "tier": null,
          "rates": [
            0.03,
            0.03,
            0.03
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "b965261d-82bb-42e7-8612-c843f41fe0fd",
          "cacheHitRate": 0.292331146748288,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 49,
            "p90": 37,
            "p95": 31.9,
            "p99": 17
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.03,
            null,
            0.03
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "0e9c6d0e-d8d9-4bdb-a33c-e54a7d3dfb4e",
          "cacheHitRate": 0.28013221351756246,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 37,
            "p90": 31,
            "p95": 29,
            "p99": 25
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 31,
      "volume": "370B",
      "endpoints": [
        {
          "provider": "Venice",
          "tag": "venice/fp4",
          "tier": null,
          "rates": [
            0.417,
            0.021,
            1.2505
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "6e13e818-e84e-4c30-b189-42a89e99b59b",
          "cacheHitRate": 0.9250411811416417,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 92,
            "p90": 57.7,
            "p95": 41.35,
            "p99": 20.27
          }
        },
        {
          "provider": "Tencent",
          "tag": "tencent/fp4",
          "tier": null,
          "rates": [
            0.417,
            0.021,
            1.2505
          ],
          "status": -2,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "b5b076de-19fd-4e5c-adc2-2420a425969e",
          "cacheHitRate": 0.9686107202026824,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 31,
            "p90": 20,
            "p95": 15,
            "p99": 7.38
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.834,
            0.042,
            2.501
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "5a80a95d-eac2-4bd6-bc5d-8c7ea5447905",
          "cacheHitRate": 0.9682743756463196,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 32.75,
            "p90": 25.1,
            "p95": 16.55,
            "p99": 12.84
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.834,
            0.042,
            2.501
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "93cee100-42d7-43b4-a5b8-ac51f44dafea",
          "cacheHitRate": 0.9223426405647767,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 107.5,
            "p90": 72.4,
            "p95": 56,
            "p99": 40.54
          }
        }
      ]
    },
    {
      "id": "amazon/ergo-1.0",
      "name": "Amazon Ergo",
      "rank": 32,
      "volume": "322B",
      "endpoints": [
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4/us",
          "tier": null,
          "rates": [
            0.9,
            0.03,
            2.1
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "c5eb3f80-f51a-49c2-9c74-34c0a2297916",
          "cacheHitRate": 0.9366754846314335,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 80,
            "p90": 59,
            "p95": 47.8,
            "p99": 19.56
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4",
          "tier": null,
          "rates": [
            0.9,
            0.03,
            2.1
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "39107a0b-bfcd-4049-bc83-f16861884c09",
          "cacheHitRate": 0.8860018985955261,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 78,
            "p90": 59.2,
            "p95": 49.25,
            "p99": 29.82
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4/eu",
          "tier": null,
          "rates": [
            0.9,
            0.0297,
            2.7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "b7a113d8-188a-4809-978f-87c4a14c2003",
          "cacheHitRate": 0.9555313543000742,
          "streamCancellation": false,
          "throughput": {
            "p50": 204.5,
            "p75": 141,
            "p90": 100,
            "p95": 84.25,
            "p99": 60.25
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/mxfp4",
          "tier": null,
          "rates": [
            0.9,
            0.0297,
            2.7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "f5314755-f67d-447c-ade6-9f36e767f6e5",
          "cacheHitRate": 0.965159382598366,
          "streamCancellation": false,
          "throughput": {
            "p50": 202,
            "p75": 117,
            "p90": 89,
            "p95": 78,
            "p99": 56.12
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp4",
          "tier": null,
          "rates": [
            0.915,
            0.03,
            2.676
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a343a86e-5ced-492c-a828-327c9361b964",
          "cacheHitRate": 0.9465721766560687,
          "streamCancellation": true,
          "throughput": {
            "p50": 290.5,
            "p75": 224,
            "p90": 156.9,
            "p95": 132.95,
            "p99": 85
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/mxfp4",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "906efcce-3dd5-470c-94d1-0172dae94cf0",
          "cacheHitRate": 0.9197410764222814,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 96,
            "p90": 75,
            "p95": 69,
            "p99": 60.4
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "25d74339-6f7d-49ad-a076-5bb23a52607a",
          "cacheHitRate": 0.8772918463465809,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 120,
            "p90": 85,
            "p95": 75,
            "p99": 56.26
          }
        },
        {
          "provider": "Reka",
          "tag": "reka",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "6491fa81-de18-4c24-8e0d-7bd6ed307135",
          "cacheHitRate": 0.9905330408678553,
          "streamCancellation": true,
          "throughput": {
            "p50": 202.5,
            "p75": 165,
            "p90": 118,
            "p95": 97.95,
            "p99": 68.46
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/global",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b3918414-a360-408a-89fa-34fba197b7b2",
          "cacheHitRate": 0.981094320073111,
          "streamCancellation": false,
          "throughput": {
            "p50": 189,
            "p75": 102,
            "p90": 32.9,
            "p95": 12,
            "p99": 10
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us",
          "tier": null,
          "rates": [
            1.1,
            0.033,
            3.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "220505d8-40e5-4148-94f9-3807580db074",
          "cacheHitRate": 0.9685536366923172,
          "streamCancellation": false,
          "throughput": {
            "p50": 191,
            "p75": 92.5,
            "p90": 30,
            "p95": 18.5,
            "p99": 10.1
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/mxfp4",
          "tier": null,
          "rates": [
            1.6,
            0.0544,
            5.05
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "23e6388d-8b09-4c96-b498-e12ff71f2fc2",
          "cacheHitRate": 0.43173238660106966,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 94.5,
            "p90": 73,
            "p95": 64.5,
            "p99": 49.48
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1214:tee",
      "name": "DeepSeek V4.1 Flash 1214 (TEE)",
      "rank": 33,
      "volume": "314B",
      "endpoints": [
        {
          "provider": "Confidential AI",
          "tag": "confidential-ai/fp8",
          "tier": null,
          "rates": [
            0.21,
            0.0021,
            1.1
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "e75689c3-470f-49ec-87cf-2fa7bf68137e",
          "cacheHitRate": 0.963953953648415,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 73,
            "p90": 52,
            "p95": 40.9,
            "p99": 25
          }
        },
        {
          "provider": "Tinfoil",
          "tag": "tinfoil",
          "tier": null,
          "rates": [
            0.6,
            0.01,
            1.45
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "4570719b-cb0d-4641-81cd-701398e35a0b",
          "cacheHitRate": 0.9365611332664395,
          "streamCancellation": false,
          "throughput": {
            "p50": 197,
            "p75": 138,
            "p90": 75,
            "p95": 47.7,
            "p99": 29.7
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            0.65,
            0.0065,
            3.35
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "b3acc51a-24e3-4f2f-be28-b7ef28807b4f",
          "cacheHitRate": 0.11653916603814245,
          "streamCancellation": true,
          "throughput": {
            "p50": 77.5,
            "p75": 49,
            "p90": 33,
            "p95": 26,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 34,
      "volume": "293B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/fp4",
          "tier": null,
          "rates": [
            0.035,
            0.0175,
            1.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "c02dc976-15cf-47bb-9d26-bd5250f94b8d",
          "cacheHitRate": 0.00889723556386913,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 29,
            "p90": 21,
            "p95": 16,
            "p99": 10
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.037,
            0.031,
            1.197
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3b527ad0-c5e2-4b70-a913-8774d5b1a887",
          "cacheHitRate": 0.4149704950067207,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 98,
            "p90": 73.4,
            "p95": 60,
            "p99": 33
          }
        },
        {
          "provider": "Near AI",
          "tag": "near-ai/fp8",
          "tier": null,
          "rates": [
            0.04,
            0.018,
            1.35
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c3111adb-ce3c-4a9b-9055-f66c1d7b9423",
          "cacheHitRate": 0.6755688961814889,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 72,
            "p90": 52,
            "p95": 40,
            "p99": 26
          }
        },
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            0.04,
            0.02,
            2.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "efcd1b24-5dbe-40ac-afdd-270a04040bc2",
          "cacheHitRate": 0.5058142444515283,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 97,
            "p90": 81,
            "p95": 62,
            "p99": 43.2
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/fp8",
          "tier": null,
          "rates": [
            0.06,
            0.059,
            1.96
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ac64fd29-1011-4b18-9e66-42d1cecd983c",
          "cacheHitRate": 0.6728484447790277,
          "streamCancellation": true,
          "throughput": {
            "p50": 330,
            "p75": 218,
            "p90": 159,
            "p95": 123,
            "p99": 75
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0204,
            1.56
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "864c5d5b-af7f-4dda-a797-eb7d1e566f2f",
          "cacheHitRate": 0.8188260603154526,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 35,
            "p90": 29,
            "p95": 24,
            "p99": 17
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            0.1,
            0.02,
            2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ad913edb-78e8-45d2-9380-5dfb3c25fef7",
          "cacheHitRate": 0.586906519320038,
          "streamCancellation": false,
          "throughput": {
            "p50": 145.5,
            "p75": 109,
            "p90": 93,
            "p95": 80,
            "p99": 65.54
          }
        },
        {
          "provider": "Tenstorrent",
          "tag": "tenstorrent/fp8",
          "tier": null,
          "rates": [
            0.13,
            0.044,
            1.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "214262f7-b9f8-44a9-860d-001c353a9fb7",
          "cacheHitRate": 0.6971728693571356,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 103,
            "p90": 87,
            "p95": 65.5,
            "p99": 33.3
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/nvfp4",
          "tier": null,
          "rates": [
            0.14,
            0.045,
            1.6
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "9ddfdb8d-2449-420c-afae-b8c60412ae53",
          "cacheHitRate": 0.6531548491443234,
          "streamCancellation": false,
          "throughput": {
            "p50": 181,
            "p75": 146,
            "p90": 118,
            "p95": 99,
            "p99": 75
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.147,
            0.031,
            1.351
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a5d87341-6ae9-4c73-94c3-447f3c3b6373",
          "cacheHitRate": 0.5937075209147823,
          "streamCancellation": false,
          "throughput": {
            "p50": 153,
            "p75": 115,
            "p90": 92,
            "p95": 76,
            "p99": 39
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.0375,
            1.875
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "49f32a08-5bb2-47ee-ad99-1c7c0d65c757",
          "cacheHitRate": 0.6366735035536251,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 57,
            "p90": 38,
            "p95": 29,
            "p99": 18
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake",
          "tier": null,
          "rates": [
            0.175,
            0.035,
            1.05
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "7be5e9de-8a58-47e8-ae55-9aae2c3de86a",
          "cacheHitRate": 0.3808839942867401,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 40,
            "p90": 30,
            "p95": 23,
            "p99": 14
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.18,
            0.036,
            1.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "eeb1535c-fe6e-4fcf-b8f3-b1dbc128baef",
          "cacheHitRate": 0.4159958710087245,
          "streamCancellation": false,
          "throughput": {
            "p50": 157.5,
            "p75": 94.25,
            "p90": 84,
            "p95": 77,
            "p99": 74.65
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
          "tier": null,
          "rates": [
            0.2,
            0.15,
            1.1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a99f162a-7ac7-49dd-bb55-25003721839d",
          "cacheHitRate": 0.6073643497811672,
          "streamCancellation": false,
          "throughput": {
            "p50": 191,
            "p75": 129,
            "p90": 90,
            "p95": 64,
            "p99": 25
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.2,
            0.15,
            1.25
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "adcebe80-d2d9-40e1-a7a4-37444a12860e",
          "cacheHitRate": 0.9047448266317202,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 98,
            "p90": 86,
            "p95": 78,
            "p99": 60.43
          }
        },
        {
          "provider": "ModelRun",
          "tag": "modelrun/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.045,
            1.45
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "20f01041-8f57-482c-adc3-3f3e5feff1cd",
          "cacheHitRate": 0.598335238664695,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 128,
            "p90": 110,
            "p95": 98.7,
            "p99": 69.34
          }
        },
        {
          "provider": "Reka",
          "tag": "reka/fp8",
          "tier": null,
          "rates": [
            0.2,
            0.04,
            1.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "15086968-df2f-4d69-86bb-c74c31644bb6",
          "cacheHitRate": 0.4517905901169801,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 92,
            "p90": 70,
            "p95": 52.85,
            "p99": 33.85
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp8",
          "tier": null,
          "rates": [
            0.225,
            0.05,
            1.98
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "c15e008c-6180-4155-8707-bde541bc7884",
          "cacheHitRate": 0.4574417435917089,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 50,
            "p90": 44,
            "p95": 42,
            "p99": 36
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.24,
            0.05,
            2.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a58a4a1f-4e83-4776-a40e-9f55b72783cb",
          "cacheHitRate": 0.6396432389659321,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 62,
            "p90": 48,
            "p95": 42,
            "p99": 32
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/bf16",
          "tier": null,
          "rates": [
            0.25,
            0.15,
            2
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "5ea61ac9-6001-4bd1-af73-066c3a7d325a",
          "cacheHitRate": 0.43957856465407,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 118,
            "p90": 95.6,
            "p95": 87.3,
            "p99": 59.66
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.425,
            0.085,
            2.55
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "ad89633e-dcff-478f-bac3-31fceadc47d2",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 15,
            "p90": 10,
            "p95": 6.8,
            "p99": 3
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.425,
            0.085,
            2.55
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "255a02bd-df93-4ea7-bda9-44d4373aae18",
          "cacheHitRate": 0.8536852016107812,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 45,
            "p90": 36,
            "p95": 30.6,
            "p99": 24.16
          },
          "write": 0.53125
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.45,
            0.05,
            3.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "11790578-9943-44c2-9d33-ffa8ab355460",
          "cacheHitRate": 0.015187026325701194,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 108,
            "p90": 69.6,
            "p95": 58.4,
            "p99": 37.48
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.45,
            0.05,
            3.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e56a0de7-f040-4dee-a36a-824fb379d883",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 33,
            "p90": 22,
            "p95": 16,
            "p99": 8
          }
        },
        {
          "provider": "Cerebras",
          "tag": "cerebras/fp16",
          "tier": null,
          "rates": [
            0.99,
            null,
            1.49
          ],
          "status": 0,
          "quantization": "fp16",
          "privacy": "private",
          "endpointId": "8eba9d88-f1f1-4280-a5da-29582a63cb76",
          "cacheHitRate": 0.5329958115535659,
          "streamCancellation": true,
          "throughput": {
            "p50": 589.5,
            "p75": 312,
            "p90": 218.6,
            "p95": 160.95,
            "p99": 99.98
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 35,
      "volume": "292B",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/fast",
          "tier": "priority",
          "rates": [
            0.153,
            0.152,
            16
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "8d85b0f2-4294-4402-b245-aa2cc23e718c",
          "cacheHitRate": 0.8550925813127918,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 72,
            "p90": 51,
            "p95": 38.15,
            "p99": 21
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer",
          "tier": null,
          "rates": [
            0.192,
            0.182,
            15.9
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7ca93c5c-e560-4e12-b256-d362cbaf2bca",
          "cacheHitRate": 0.8655957008897329,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 71,
            "p90": 55,
            "p95": 44,
            "p99": 30
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.345,
            0.1725,
            16.58
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "57615dec-899a-41e7-8cab-1e2914497f0c",
          "cacheHitRate": 0.7839540907652435,
          "streamCancellation": true,
          "throughput": {
            "p50": 47.5,
            "p75": 27,
            "p90": 13,
            "p95": 8,
            "p99": 3.51
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.517,
            0.243,
            10.656
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7ebfbbfa-66db-4673-a42b-cbd241283671",
          "cacheHitRate": 0.8507917106085987,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 74,
            "p90": 48.9,
            "p95": 37,
            "p99": 18
          }
        },
        {
          "provider": "Inferact vLLM",
          "tag": "inferact-vllm/us",
          "tier": null,
          "rates": [
            1.09,
            0.17,
            11.8
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "03b9dc0f-9d24-4621-8af4-f84edddae6b3",
          "cacheHitRate": 0.887550177334577,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 60,
            "p90": 40,
            "p95": 31,
            "p99": 18
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            1.18,
            0.118,
            15.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "3795e979-6dc5-4b37-8f21-2cff1eb4b055",
          "cacheHitRate": 0.8461081601535274,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 58,
            "p90": 42,
            "p95": 30,
            "p99": 15.2
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            1.18,
            0.118,
            15.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "21fab3d0-2708-427e-b0dd-e37008d23179",
          "cacheHitRate": 0.8654775795556352,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 50.75,
            "p90": 34,
            "p95": 26,
            "p99": 9.41
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/spot",
          "tier": null,
          "rates": [
            1.5,
            0.15,
            7.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c71b39f0-5bb3-43fd-9ea1-d6c1b55c3ff6",
          "cacheHitRate": 0.7622842542387228,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 53,
            "p90": 34,
            "p95": 22,
            "p99": 13
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us/fast",
          "tier": "priority",
          "rates": [
            1.87,
            0.187,
            18
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5af115c5-b442-4e76-abae-92b15e3e0f9a",
          "cacheHitRate": 0.843343961655329,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 75,
            "p90": 50,
            "p95": 38,
            "p99": 22.05
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fast",
          "tier": "priority",
          "rates": [
            1.87,
            0.187,
            18
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "0a1c4fd3-734e-41cd-88c1-60bb779a9968",
          "cacheHitRate": 0.8310638191526225,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 64,
            "p90": 34,
            "p95": 24.6,
            "p99": 18.04
          }
        },
        {
          "provider": "KT",
          "tag": "kt/nvfp4",
          "tier": null,
          "rates": [
            2,
            0.2,
            15
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "44015f85-120c-4d9f-84f8-b1d2e996e01e",
          "cacheHitRate": 0.9212289035115179,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 71.25,
            "p90": 45.5,
            "p95": 35.5,
            "p99": 28.75
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4",
          "tier": null,
          "rates": [
            2.28,
            0.23,
            11.39
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "79318c80-60a5-418a-abbe-2981fc3127e1",
          "cacheHitRate": 0.9122204445591436,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 84,
            "p90": 65,
            "p95": 50,
            "p99": 24
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            2.55,
            0.255,
            12.95
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "41a52135-d32a-4e3d-bb99-6e83f56199e2",
          "cacheHitRate": 0.8134343659059097,
          "streamCancellation": true,
          "throughput": {
            "p50": 37.5,
            "p75": 27,
            "p90": 19.1,
            "p95": 15.55,
            "p99": 14.51
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/mxfp4",
          "tier": null,
          "rates": [
            2.85,
            0.285,
            14.25
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "2f9124ef-703c-48bb-aaca-5b200abc76df",
          "cacheHitRate": 0.900830482463458,
          "streamCancellation": true,
          "throughput": {
            "p50": 77.5,
            "p75": 62,
            "p90": 47,
            "p95": 38,
            "p99": 26
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "063f6f18-deab-4ffd-892c-dd55f8ffea27",
          "cacheHitRate": 0.21350089403294967,
          "streamCancellation": false,
          "throughput": {
            "p50": 61.5,
            "p75": 54,
            "p90": 46,
            "p95": 39,
            "p99": 21.14
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-2",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "8c250f96-37af-4986-97fd-728ab82a06d2",
          "cacheHitRate": 0.8688556190113325,
          "streamCancellation": false,
          "throughput": {
            "p50": 133,
            "p75": 86,
            "p90": 53,
            "p95": 37,
            "p99": 16
          },
          "write": 3.75
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp4",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8af1d210-6170-42c4-bcfc-a6c59a33ebbe",
          "cacheHitRate": 0.8468751275019487,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 98,
            "p90": 62,
            "p95": 48.6,
            "p99": 31
          }
        },
        {
          "provider": "Modal",
          "tag": "modal/mxfp4",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "dc5986e0-9167-488a-b5a3-8a879ac5c373",
          "cacheHitRate": 0.8850850605754104,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 46.25,
            "p90": 37,
            "p95": 32.65,
            "p99": 18.93
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "4f904c8c-3c21-4f73-81bd-d503fd3974e8",
          "cacheHitRate": 0.848764331252788,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 84,
            "p90": 67,
            "p95": 54,
            "p99": 41
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c931306c-7eb4-4d77-be86-7cdf65f1ca9a",
          "cacheHitRate": 0.8040514942229043,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 51.5,
            "p90": 32,
            "p95": 28,
            "p99": 17.54
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1119cd79-663f-4b30-bb1b-84a862607544",
          "cacheHitRate": 0.8268092990193309,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 61.75,
            "p90": 46,
            "p95": 38.25,
            "p99": 29.2
          }
        },
        {
          "provider": "Moonshot AI",
          "tag": "moonshotai",
          "tier": null,
          "rates": [
            3,
            0.3,
            15
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "650c9b12-7b6d-444d-8d92-df8daef84d7a",
          "cacheHitRate": 0.7933563887433751,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 30,
            "p90": 25,
            "p95": 22,
            "p99": 14
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/us-east-1",
          "tier": null,
          "rates": [
            3.3,
            0.33,
            16.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3b62c90d-95e4-410b-866c-3239a6e93dc1",
          "cacheHitRate": 0.9793266259952097,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 66,
            "p90": 38,
            "p95": 32,
            "p99": 15.72
          },
          "write": 4.125
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            3.45,
            0.345,
            17.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "e028b763-82b2-4bfd-8269-7d787cd5c083",
          "cacheHitRate": 0.9515541329387149,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 31,
            "p90": 22,
            "p95": 18,
            "p99": 7.1
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            3.75,
            0.375,
            18.75
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "af74698c-4848-4d8c-a202-2b76aafb7b5a",
          "cacheHitRate": 0.5179187452062288,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 77,
            "p90": 68,
            "p95": 63,
            "p99": 45
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            4.5,
            0.45,
            22.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f50728fe-ff50-4cff-af66-e78eceec3dfc",
          "cacheHitRate": 0.7673023788948733,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 94.5,
            "p90": 69.5,
            "p95": 45.75,
            "p99": 42.55
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/us",
          "tier": null,
          "rates": [
            4.5,
            0.45,
            22.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "40858a97-f093-4e81-9990-03f8d282ccc3",
          "cacheHitRate": 0.8195022063994102,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 40,
            "p90": 26.2,
            "p95": 23,
            "p99": 15.56
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks/fast",
          "tier": "priority",
          "rates": [
            4.5,
            0.45,
            22.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3b35bc1d-1b58-48de-a137-fef1df4e426c",
          "cacheHitRate": 0.90258715992399,
          "streamCancellation": true,
          "throughput": {
            "p50": 135.5,
            "p75": 109,
            "p90": 87.3,
            "p95": 72,
            "p99": 31.15
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 36,
      "volume": "263B",
      "endpoints": [
        {
          "provider": "Near AI",
          "tag": "near-ai/fp4",
          "tier": null,
          "rates": [
            0.03,
            0.015,
            0.15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "cb90ebe8-debc-4bf6-a79f-c1f0f2fbbe88",
          "cacheHitRate": 0.5666599549909138,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 62,
            "p90": 48,
            "p95": 39,
            "p99": 23
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp4",
          "tier": null,
          "rates": [
            0.03,
            0.03,
            0.17
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5595698f-9ce8-4aa8-8037-f0d7d3c13d2a",
          "cacheHitRate": 0.2762458798918215,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 38,
            "p90": 34,
            "p95": 31,
            "p99": 24
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            0.03,
            0.03,
            0.187
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "08a6dab7-09b5-4875-8f9b-f498f8f4173a",
          "cacheHitRate": 0.2544638618477666,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 54,
            "p90": 48,
            "p95": 44,
            "p99": 36
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16",
          "tier": null,
          "rates": [
            0.037,
            0.0185,
            0.17
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "85835306-dba3-4334-87bc-ab9ffa5c9c62",
          "cacheHitRate": 0.6285632359922596,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 24,
            "p90": 18,
            "p95": 16,
            "p99": 12.91
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/bf16",
          "tier": null,
          "rates": [
            0.05,
            0.05,
            0.25
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "77161aa8-a8ac-484e-b8b5-641de35b4af9",
          "cacheHitRate": 0.41751754649739553,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 150,
            "p90": 116,
            "p95": 97,
            "p99": 57
          }
        },
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.06,
            0.012,
            0.42
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f731010c-7359-4b80-b327-eea871e58f55",
          "cacheHitRate": 0.4287235238492008,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 34,
            "p90": 28,
            "p95": 25,
            "p99": 19
          }
        },
        {
          "provider": "Google",
          "tag": "google-vertex/global",
          "tier": null,
          "rates": [
            0.09,
            null,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "safety",
          "endpointId": "93ec7f6d-c7aa-44c1-b9a7-2cd664a17b13",
          "cacheHitRate": 0.31958024248098604,
          "streamCancellation": false,
          "throughput": {
            "p50": 201,
            "p75": 140,
            "p90": 80,
            "p95": 72,
            "p99": 63
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.055,
            0.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "cedca069-169c-4bc2-963a-7ad3a21380c8",
          "cacheHitRate": 0.5941294990042882,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 113,
            "p90": 91,
            "p95": 76,
            "p99": 46
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.105,
            0.095,
            0.225
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "6a042b7a-82b2-425b-8d0f-4834f7be44dd",
          "cacheHitRate": 0.6097472012957034,
          "streamCancellation": false,
          "throughput": {
            "p50": 149,
            "p75": 113,
            "p90": 81,
            "p95": 61,
            "p99": 33
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/mxfp4",
          "tier": null,
          "rates": [
            0.12,
            0.042,
            0.5
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "logs",
          "endpointId": "6668690f-d4f8-4fc3-ad04-2a62df40875a",
          "cacheHitRate": 0.5785634838591487,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 52,
            "p90": 40,
            "p95": 36.8,
            "p99": 30.4
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4/us",
          "tier": null,
          "rates": [
            0.13,
            0.13,
            0.65
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8727923e-c4b6-4dac-b5d5-6f2238b35a25",
          "cacheHitRate": 0.34587080977222134,
          "streamCancellation": true,
          "throughput": {
            "p50": 260,
            "p75": 208,
            "p90": 173,
            "p95": 151,
            "p99": 108.37
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            0.13,
            0.13,
            0.65
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "000e507a-4d52-4dee-927a-8ece3a7b0c28",
          "cacheHitRate": 0.3748995810735336,
          "streamCancellation": true,
          "throughput": {
            "p50": 252,
            "p75": 201,
            "p90": 170,
            "p95": 147,
            "p99": 111.11
          }
        },
        {
          "provider": "SambaNova",
          "tag": "sambanova",
          "tier": null,
          "rates": [
            0.14,
            null,
            0.95
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f487438c-e29a-408a-b38b-14045101a90d",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 243,
            "p75": 213.5,
            "p90": 175.8,
            "p95": 95.6,
            "p99": 20.06
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock",
          "tier": null,
          "rates": [
            0.15,
            null,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b3f80c05-e31a-44f6-b63f-414467b87553",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 310.5,
            "p75": 214.25,
            "p90": 140.7,
            "p95": 116,
            "p99": 62.77
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.075,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "ce118593-d9b2-4d2d-bcd4-33f0609b42f1",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 52,
            "p90": 41,
            "p95": 37,
            "p99": 26
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fast",
          "tier": "priority",
          "rates": [
            0.15,
            null,
            0.75
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "281b622a-375e-4852-852f-bc708fc289ea",
          "cacheHitRate": 0.6571020609625051,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 133,
            "p90": 111,
            "p95": 99,
            "p99": 74
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/eu-west-1",
          "tier": null,
          "rates": [
            0.18,
            null,
            0.7
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "eda49f69-50b8-4385-9ecd-8452c15a8253",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 185,
            "p75": 151,
            "p90": 118.8,
            "p95": 93,
            "p99": 52.08
          }
        },
        {
          "provider": "Groq",
          "tag": "groq",
          "tier": null,
          "rates": [
            0.33,
            0.17,
            0.71
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "900c5273-4931-4e9f-bb52-57935dd154b4",
          "cacheHitRate": 0.5077624450634772,
          "streamCancellation": false,
          "throughput": {
            "p50": 589,
            "p75": 456,
            "p90": 331,
            "p95": 271,
            "p99": 179
          }
        },
        {
          "provider": "Cerebras",
          "tag": "cerebras/fp16",
          "tier": null,
          "rates": [
            0.35,
            null,
            0.75
          ],
          "status": 0,
          "quantization": "fp16",
          "privacy": "private",
          "endpointId": "20cbeb96-747f-42b6-a371-266a1bcd1e6c",
          "cacheHitRate": 0.7413413882524623,
          "streamCancellation": true,
          "throughput": {
            "p50": 730,
            "p75": 503,
            "p90": 351,
            "p95": 289,
            "p99": 203.91
          }
        }
      ]
    },
    {
      "id": "meta/muse-glimmer-1.5",
      "name": "Muse Glimmer 1.5",
      "rank": 37,
      "volume": "243B",
      "endpoints": [
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            0.26,
            0.035,
            1.08
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f7679217-1d86-4aaa-a44f-e29188a4ae85",
          "cacheHitRate": 0.9291329605456808,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 101,
            "p90": 66,
            "p95": 50.3,
            "p99": 30.46
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.27,
            0.036,
            1.08
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "2a2bc96c-7d3e-45a1-9af4-be8c16540682",
          "cacheHitRate": 0.7957783954279104,
          "streamCancellation": false,
          "throughput": {
            "p50": 201,
            "p75": 166,
            "p90": 135.4,
            "p95": 105,
            "p99": 59.92
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.3,
            0.039,
            1.2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "d7c33ba6-795a-4cde-a905-c246cc4b48c1",
          "cacheHitRate": 0.5418830594479443,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 76,
            "p90": 55.5,
            "p95": 49.5,
            "p99": 30.75
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.3,
            0.04,
            1.2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e8cd192f-ad71-4c96-8a8f-f76647c5d0e2",
          "cacheHitRate": 0.8718551266617557,
          "streamCancellation": false,
          "throughput": {
            "p50": 230,
            "p75": 191,
            "p90": 171.4,
            "p95": 156.4,
            "p99": 98.84
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.3,
            0.04,
            1.2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "6e67b6fd-b3d0-4458-8ec0-cafec5ad7bed",
          "cacheHitRate": 0.7512473244284942,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 93.5,
            "p90": 55.8,
            "p95": 40,
            "p99": 24
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
          "tier": null,
          "rates": [
            0.3,
            0.04,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "49674d83-3690-4877-a4b5-83f62a0bf498",
          "cacheHitRate": 0.8794066530455685,
          "streamCancellation": false,
          "throughput": {
            "p50": 357,
            "p75": 262,
            "p90": 187,
            "p95": 141,
            "p99": 57.91
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 38,
      "volume": "232B",
      "endpoints": [
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.259,
            0.14,
            0.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "b39a588a-b338-43ba-b046-226b9e24afa8",
          "cacheHitRate": 0.6604966343334047,
          "streamCancellation": false,
          "throughput": {
            "p50": 18,
            "p75": 14,
            "p90": 11,
            "p95": 9,
            "p99": 6
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.26,
            0.13,
            0.38
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f270e10b-1d21-4345-9e4e-662ddb5ba441",
          "cacheHitRate": 0.7004681742206927,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 21,
            "p90": 17,
            "p95": 12,
            "p99": 10
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.28,
            0.028,
            0.42
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "75e0b00b-8cf7-407a-aa0a-6564f158b431",
          "streamCancellation": true
        },
        {
          "provider": "Featherless",
          "tag": "featherless/fp8",
          "tier": null,
          "rates": [
            0.63,
            0.07,
            1.12
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "79268b39-fdd2-49ae-bdfc-ef3af90f0c3c",
          "cacheHitRate": 0.36559436150213237,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 21,
            "p90": 16,
            "p95": 13,
            "p99": 9
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp8",
          "tier": null,
          "rates": [
            1.42,
            0.2982,
            4.7
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "f8300023-d630-4c62-b814-5dfa7590609a",
          "cacheHitRate": 0.6166978564884347,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 44,
            "p90": 32,
            "p95": 25,
            "p99": 14
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
      "rank": 39,
      "volume": "189B",
      "endpoints": [
        {
          "provider": "Nvidia",
          "tag": "nvidia",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": -5,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "36402cf4-40a3-4188-b964-5625d8052cc0",
          "cacheHitRate": 0.6464614436342228,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 42,
            "p90": 32,
            "p95": 25,
            "p99": 14
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
      "name": "Nemotron 3 Ultra (free)",
      "rank": 40,
      "volume": "184B",
      "endpoints": [
        {
          "provider": "Nvidia",
          "tag": "nvidia",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "72416acd-887a-4940-9ccc-1f22d9e17dbc",
          "cacheHitRate": 0.8587154693707917,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 80,
            "p90": 50,
            "p95": 39,
            "p99": 17
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-20b",
      "name": "gpt-oss-20b",
      "rank": 41,
      "volume": "155B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/fp4",
          "tier": null,
          "rates": [
            0.017,
            0.0085,
            0.085
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "e5149726-1456-4cba-8f55-2fd44345af51",
          "cacheHitRate": 0.27784114324305603,
          "streamCancellation": false,
          "throughput": {
            "p50": 91.5,
            "p75": 68,
            "p90": 49,
            "p95": 36,
            "p99": 18
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp4",
          "tier": null,
          "rates": [
            0.018,
            0.009,
            0.09
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "b61e45c4-cd4f-49c1-945f-fbfc22213878",
          "cacheHitRate": 0.4100981675481144,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 82,
            "p90": 69,
            "p95": 61,
            "p99": 46.91
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16/flex",
          "tier": "flex",
          "rates": [
            0.024,
            0.012,
            0.112
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "0e400035-efac-4d09-8615-b96787ff9573",
          "cacheHitRate": 0.35240421898979807,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 87,
            "p90": 63,
            "p95": 52,
            "p99": 37.43
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp4",
          "tier": null,
          "rates": [
            0.03,
            0.03,
            0.13
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e668be79-ecd1-4163-9cec-7a3664486541",
          "cacheHitRate": 0.4150652034892818,
          "streamCancellation": true,
          "throughput": {
            "p50": 214,
            "p75": 173,
            "p90": 137.1,
            "p95": 121,
            "p99": 96
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16",
          "tier": null,
          "rates": [
            0.03,
            0.015,
            0.14
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "bfc33027-e2bd-4d16-9ee2-cee1913475f0",
          "cacheHitRate": 0.4591114225789949,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 135,
            "p90": 112,
            "p95": 92.45,
            "p99": 48.63
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp4",
          "tier": null,
          "rates": [
            0.03,
            0.02,
            0.15
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8febad8c-bc14-42f6-9b78-67e46f6c0cfb",
          "cacheHitRate": 0.7033516792017026,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 96,
            "p90": 85,
            "p95": 79,
            "p99": 69
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.04,
            null,
            0.18
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "73e031d2-12fd-49a3-8284-44d902295c23",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 91.5,
            "p75": 69.5,
            "p90": 45,
            "p95": 36.35,
            "p99": 26.01
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock",
          "tier": null,
          "rates": [
            0.07,
            null,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3dab0c5c-47bb-4f84-aaf0-dcc5aec260bf",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 322,
            "p75": 242,
            "p90": 194.3,
            "p95": 175,
            "p99": 114.11
          }
        },
        {
          "provider": "Amazon Bedrock",
          "tag": "amazon-bedrock/eu-west-1",
          "tier": null,
          "rates": [
            0.08,
            null,
            0.35
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9dd64d3e-4b3f-4cf0-b045-35a2c5e1c821",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 127,
            "p75": 104,
            "p90": 85.6,
            "p95": 76.6,
            "p99": 71.32
          }
        },
        {
          "provider": "Groq",
          "tag": "groq",
          "tier": null,
          "rates": [
            0.17,
            0.09,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "60654a45-42cc-48ee-8b1d-47bd44d0ecb0",
          "cacheHitRate": 0.4920245612002398,
          "streamCancellation": false,
          "throughput": {
            "p50": 638,
            "p75": 478,
            "p90": 318.1,
            "p95": 245,
            "p99": 165
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.18,
            0.3
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e51a0e22-c86d-4fce-8344-5989e5d68461",
          "cacheHitRate": 0.39904323426049526,
          "streamCancellation": false,
          "throughput": {
            "p50": 230.5,
            "p75": 177.25,
            "p90": 134.7,
            "p95": 121.7,
            "p99": 95.77
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 42,
      "volume": "139B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/fp4",
          "tier": null,
          "rates": [
            0.05,
            0.025,
            0.7
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "babd4746-9e93-4855-8578-4b40539a5f4a",
          "cacheHitRate": 0.07196975306819273,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 36,
            "p90": 30,
            "p95": 27,
            "p99": 19
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.06,
            0.054,
            0.45
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3c1cf9fa-ff00-42ec-8ee8-01b7d47f1b91",
          "cacheHitRate": 0.26350144256095476,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 83,
            "p90": 63,
            "p95": 53,
            "p99": 40
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/flex",
          "tier": "flex",
          "rates": [
            0.08,
            0.08,
            0.76
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1202fc7c-2fd7-4678-ab1b-a43c8aeb3465",
          "cacheHitRate": 0.10717588709507002,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 57,
            "p90": 34,
            "p95": 30,
            "p99": 24
          }
        },
        {
          "provider": "Ambient",
          "tag": "ambient/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.04,
            0.88
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "c0a694e3-0317-4a15-8c53-14a8cf4d116a",
          "cacheHitRate": 0.19433448548863613,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 73,
            "p90": 61,
            "p95": 49,
            "p99": 31.6
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.035,
            0.89
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "13884dd2-337d-4b36-a853-606e5eb1049a",
          "cacheHitRate": 0.05596994560794025,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 156,
            "p90": 117,
            "p95": 105,
            "p99": 75.35
          }
        },
        {
          "provider": "AkashML",
          "tag": "akashml/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.05,
            0.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "4b2c2cec-2b41-42d0-adf6-131c28558141",
          "cacheHitRate": 0.05384892208104296,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 80,
            "p90": 66,
            "p95": 59,
            "p99": 46
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.025,
            0.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "57ebdffc-b059-4d92-a1ac-94436bae3d31",
          "cacheHitRate": 0.6865998611649369,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 112,
            "p90": 88,
            "p95": 67,
            "p99": 43.37
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.1,
            0.95
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8858bfd6-7383-41fa-8cc1-f14511cb2e09",
          "cacheHitRate": 0.056482401801805394,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 31,
            "p90": 27,
            "p95": 25,
            "p99": 22
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.12,
            0.108,
            0.9
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1c5860b5-80d6-41c5-aea6-70a8bdb7b694",
          "cacheHitRate": 0.5896503766767331,
          "streamCancellation": false,
          "throughput": {
            "p50": 160,
            "p75": 120.5,
            "p90": 96,
            "p95": 83.1,
            "p99": 65.43
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp8/priority",
          "tier": "priority",
          "rates": [
            0.15,
            0.15,
            1.425
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "e7e13863-80ed-4593-8244-13d22d5983b9",
          "cacheHitRate": 0.04357262242326978,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 35,
            "p90": 32,
            "p95": 30.8,
            "p99": 24.24
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.24,
            0.216,
            1.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a491b9f8-152a-4bfc-a416-c065ab794417",
          "cacheHitRate": 0.164150327224276,
          "streamCancellation": false,
          "throughput": {
            "p50": 169,
            "p75": 107,
            "p90": 64.6,
            "p95": 44.2,
            "p99": 30.24
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.24,
            0.15,
            1.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "c1ef920a-0527-464d-ac1c-a320de7539ab",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 46,
            "p90": 33,
            "p95": 27,
            "p99": 7
          }
        }
      ]
    },
    {
      "id": "prime-intellect/intellect-4:free",
      "name": "INTELLECT-4 (free)",
      "rank": 43,
      "volume": "107B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/mxfp8",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "mxfp8",
          "privacy": "train",
          "endpointId": "26c0c5c5-310b-4671-82a0-d64acdb02d15",
          "cacheHitRate": 0.7612198234918689,
          "streamCancellation": false,
          "throughput": {
            "p50": 190.5,
            "p75": 146,
            "p90": 115,
            "p95": 71.75,
            "p99": 24
          }
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 44,
      "volume": "85.6B",
      "endpoints": [
        {
          "provider": "Liquid",
          "tag": "liquid",
          "tier": null,
          "rates": [
            0,
            null,
            0
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "c1b4dced-1eb7-474c-bd0e-f4ea9d2d789d",
          "cacheHitRate": 0.38398199861665916,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 66,
            "p90": 31,
            "p95": 20,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "prime-intellect/intellect-4",
      "name": "INTELLECT-4",
      "rank": 45,
      "volume": "76.3B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/mxfp8",
          "tier": null,
          "rates": [
            0.1,
            0.01,
            0.4
          ],
          "status": 0,
          "quantization": "mxfp8",
          "privacy": "private",
          "endpointId": "76508c9e-9d9a-47f2-b482-6ea8bd52c32d",
          "cacheHitRate": 0.8005562591860714,
          "streamCancellation": false,
          "throughput": {
            "p50": 156,
            "p75": 133,
            "p90": 107,
            "p95": 80.4,
            "p99": 49.72
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 46,
      "volume": "73.2B",
      "endpoints": [
        {
          "provider": "DigitalOcean",
          "tag": "digitalocean",
          "tier": null,
          "rates": [
            0.57,
            0.114,
            2.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2a0301df-dc82-4c78-96f7-1b55fef17ec6",
          "cacheHitRate": 0.5937588015144108,
          "streamCancellation": true,
          "throughput": {
            "p50": 59.5,
            "p75": 49,
            "p90": 40,
            "p95": 37,
            "p99": 28
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/int4",
          "tier": null,
          "rates": [
            0.57,
            0.14,
            3.41
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "9bdd7d54-5cfa-4fa8-988b-345ef4b9fd68",
          "cacheHitRate": 0.6933846405896432,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 90,
            "p90": 69,
            "p95": 56,
            "p99": 31.78
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/flex",
          "tier": "flex",
          "rates": [
            0.6,
            0.12,
            2.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "594fca7f-d43f-49b3-83eb-a7c906810e8b",
          "cacheHitRate": 0.6909276209656532,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 20,
            "p90": 13,
            "p95": 11,
            "p99": 8
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/fp4",
          "tier": null,
          "rates": [
            0.65,
            0.15,
            3.41
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e69ee126-96d0-46cd-89e8-7519b66ad0b1",
          "cacheHitRate": 0.7372917266868411,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 88,
            "p90": 66,
            "p95": 52,
            "p99": 34.31
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/bf16",
          "tier": null,
          "rates": [
            0.7,
            0.35,
            3.5
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "6543d82c-39bc-43f3-b686-5a30533f6ad7",
          "cacheHitRate": 0.5189744910694412,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 59,
            "p90": 51,
            "p95": 45,
            "p99": 34.64
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.75,
            0.15,
            3.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a2828210-ff0a-4882-9a4f-cce2aca73946",
          "cacheHitRate": 0.711297776053156,
          "streamCancellation": true,
          "throughput": {
            "p50": 18,
            "p75": 14,
            "p90": 10,
            "p95": 7,
            "p99": 4
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/int4",
          "tier": null,
          "rates": [
            0.75,
            0.16,
            3.5
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "add59ea9-3c98-449b-b159-c5ff38127068",
          "cacheHitRate": 0.573242401309916,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 22,
            "p90": 19,
            "p95": 18,
            "p99": 16.75
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.77,
            0.14,
            3.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6ebc1d51-2760-4277-8c1e-c8ce9e01c18e",
          "cacheHitRate": 0.3450222298330067,
          "streamCancellation": false,
          "throughput": {
            "p50": 24,
            "p75": 21,
            "p90": 19,
            "p95": 17.5,
            "p99": 15
          }
        },
        {
          "provider": "Azure",
          "tag": "azure",
          "tier": null,
          "rates": [
            0.95,
            0.16,
            4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3a42cda9-581f-414c-851c-313ce1d9a80c",
          "cacheHitRate": 0.2582342168340432,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 84,
            "p90": 50,
            "p95": 30,
            "p99": 17
          }
        },
        {
          "provider": "Moonshot AI",
          "tag": "moonshotai",
          "tier": null,
          "rates": [
            0.95,
            0.16,
            4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "90b5957c-b5ba-485a-9b23-d3e9a8abffc1",
          "cacheHitRate": 0.8498515617024262,
          "streamCancellation": true,
          "throughput": {
            "p50": 36,
            "p75": 31,
            "p90": 25,
            "p95": 22,
            "p99": 13
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4/priority",
          "tier": "priority",
          "rates": [
            1.125,
            0.225,
            5.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "b76c0aab-9b92-40d1-93cc-2e39523475e2",
          "cacheHitRate": 0.5665425788009558,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 21,
            "p90": 16.5,
            "p95": 14,
            "p99": 11.65
          }
        }
      ]
    },
    {
      "id": "qwen/qwen4-35b-a3b:tee",
      "name": "Qwen4 35B A3B (TEE)",
      "rank": 47,
      "volume": "66.7B",
      "endpoints": [
        {
          "provider": "Cohere",
          "tag": "cohere/fp8",
          "tier": null,
          "rates": [
            0.029,
            0.00145,
            0.175
          ],
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ba4b6e5f-0374-4016-baea-3ceb3df055aa",
          "cacheHitRate": 0.5759051260514834,
          "streamCancellation": true
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.37
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "be77b176-8410-4f27-92a7-870af4000db8",
          "cacheHitRate": 0.5157451202168123,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 64,
            "p90": 32,
            "p95": 21,
            "p99": 11.35
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 48,
      "volume": "65B",
      "endpoints": [
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/nvfp4",
          "tier": null,
          "rates": [
            0.06,
            0.01,
            0.35
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "logs",
          "endpointId": "e114048d-f073-4ea2-be12-05d113480be9",
          "cacheHitRate": 0.0972984957233074,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 32,
            "p90": 27,
            "p95": 24.4,
            "p99": 19.28
          }
        },
        {
          "provider": "Crusoe",
          "tag": "crusoe/bf16",
          "tier": null,
          "rates": [
            0.1,
            0.08,
            0.4
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "719d0b53-cc58-4aa8-856f-dc7192f78729",
          "cacheHitRate": 0.7165562061643395,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 85,
            "p90": 67,
            "p95": 61,
            "p99": 50
          }
        },
        {
          "provider": "River",
          "tag": "river",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.45
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c67bf88d-b29d-4b95-98f6-85d7acadc0ee",
          "cacheHitRate": 0.29928467776533524,
          "streamCancellation": false,
          "throughput": {
            "p50": 32,
            "p75": 27,
            "p90": 25,
            "p95": 24,
            "p99": 23
          }
        },
        {
          "provider": "CoreWeave",
          "tag": "coreweave/nvfp4",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.47
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "7c584b34-1286-491c-8ee6-d7909f84fc19",
          "cacheHitRate": 0.8849273561217064,
          "streamCancellation": true,
          "throughput": {
            "p50": 389,
            "p75": 253.25,
            "p90": 157,
            "p95": 108.65,
            "p99": 52.2
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/nvfp4",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.5
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "1ac1274f-e860-4220-b129-d295f0f43da0",
          "cacheHitRate": 0.7091243221395277,
          "streamCancellation": false,
          "throughput": {
            "p50": 159,
            "p75": 130,
            "p90": 110,
            "p95": 97,
            "p99": 59
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "6a42a031-5822-4d00-a401-090b7f1bc351",
          "cacheHitRate": 0.39371722389832686,
          "streamCancellation": true,
          "throughput": {
            "p50": 256,
            "p75": 210,
            "p90": 167,
            "p95": 139,
            "p99": 94
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.02,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "53e78594-2a96-4584-bc98-584e0508e436",
          "cacheHitRate": 0.7264138454993424,
          "streamCancellation": true,
          "throughput": {
            "p50": 203,
            "p75": 170,
            "p90": 139,
            "p95": 116,
            "p99": 71
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            0.1875,
            0.025,
            0.625
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "19810f4a-120b-48fd-91c7-1f71e5d4e055",
          "cacheHitRate": 0.45210221159973635,
          "streamCancellation": true,
          "throughput": {
            "p50": 239,
            "p75": 192,
            "p90": 158,
            "p95": 136,
            "p99": 99.31
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            0.2,
            0.04,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "33b38b77-1f8f-4817-871b-cc52381d6890",
          "cacheHitRate": 0.12896435674866719,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 129,
            "p90": 104,
            "p95": 87,
            "p99": 58.48
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            0.2,
            0.04,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5384b3f0-0402-4832-9b8e-844dba62a32a",
          "cacheHitRate": 0.7229819553651194,
          "streamCancellation": true,
          "throughput": {
            "p50": 307,
            "p75": 260,
            "p90": 216,
            "p95": 184,
            "p99": 134
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5-9B",
      "rank": 49,
      "volume": "63.1B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.0425,
            0.03825,
            0.0625
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "ce2f31de-296c-48f7-bb11-cd4cf51abc12",
          "cacheHitRate": 0.10291986406685877,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 117,
            "p90": 89,
            "p95": 73,
            "p99": 48
          }
        },
        {
          "provider": "Darkbloom",
          "tag": "darkbloom/fp4",
          "tier": null,
          "rates": [
            0.07644,
            0.04,
            0.11172
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "a805a3bd-3eec-4311-b47c-d3d75bbff5c3",
          "cacheHitRate": 0.04550062753291019,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 54.75,
            "p90": 39.9,
            "p95": 32.95,
            "p99": 16.09
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16/flex",
          "tier": "flex",
          "rates": [
            0.08,
            null,
            0.12
          ],
          "status": -5,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "a764e0ee-804a-42cf-960e-5b0bb0b43edc",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 35,
            "p90": 25,
            "p95": 19.2,
            "p99": 2
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.085,
            0.0765,
            0.125
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "8c3fbe50-de8a-43eb-a1f0-3621a4202f03",
          "cacheHitRate": 0.5222452236974628,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 93,
            "p90": 53,
            "p95": 37,
            "p99": 16
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.1,
            null,
            0.15
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "9de3d9d3-be5f-402f-8bb0-fb5de1bf0f91",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 46,
            "p90": 37,
            "p95": 34,
            "p99": 28
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16",
          "tier": null,
          "rates": [
            0.1,
            null,
            0.15
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "073a2dde-9ebc-4ae0-840f-c84fc8f72247",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 107,
            "p90": 87,
            "p95": 76,
            "p99": 59
          }
        },
        {
          "provider": "Parasail",
          "tag": "parasail/bf16",
          "tier": null,
          "rates": [
            0.1,
            null,
            0.25
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "02b618a1-b3fa-4b5c-8626-45c0e7c157d0",
          "cacheHitRate": 0.20480043358754985,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 108,
            "p90": 80,
            "p95": 66,
            "p99": 45.94
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/bf16/priority",
          "tier": "priority",
          "rates": [
            0.15,
            null,
            0.225
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "4edb0a74-fdb0-4420-8ff3-880cba266faa",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 53.75,
            "p90": 36,
            "p95": 27,
            "p99": 16.47
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fast",
          "tier": "priority",
          "rates": [
            0.17,
            0.153,
            0.25
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "29f2862a-3445-48c8-97e1-745f14358d93",
          "cacheHitRate": 0.13671258603278888,
          "streamCancellation": false,
          "throughput": {
            "p50": 196.5,
            "p75": 140.25,
            "p90": 106.9,
            "p95": 94.9,
            "p99": 68.54
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            0.17,
            null,
            0.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "00d506d9-a5e9-4382-a2b9-d54732365594",
          "cacheHitRate": 0.726043707206758,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 48,
            "p90": 40,
            "p95": 34,
            "p99": 26
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 50,
      "volume": "45.7B",
      "endpoints": [
        {
          "provider": "Mistral",
          "tag": "mistral/zdr",
          "tier": null,
          "rates": [
            0.7,
            0.07,
            2.1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "540e63db-cc7c-4556-bb67-d449579bcf1a",
          "cacheHitRate": 0.7916570466188059,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 77,
            "p90": 59,
            "p95": 48,
            "p99": 17
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-12-31T02:01:13.545Z"
};
