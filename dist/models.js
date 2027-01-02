window.OPEN_MODEL_DATA = {
  "weekThrough": "2027-01-01",
  "pricingDate": "2027-01-02",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1214",
      "name": "DeepSeek V4.1 Flash 1214",
      "rank": 1,
      "volume": "127T",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu",
          "tier": null,
          "rates": [
            0.03,
            0.0006,
            0.12
          ],
          "status": -2,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "8fca7b77-96b1-4123-9910-376c76bdcbbd",
          "cacheHitRate": 0.32167449097656237,
          "streamCancellation": true,
          "throughput": {
            "p50": 170.5,
            "p75": 102.25,
            "p90": 57,
            "p95": 36,
            "p99": 10
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            0.03,
            0.01,
            0.19
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7dcea877-6582-4788-b7ce-e366f7160407",
          "cacheHitRate": 0.8257073173624457,
          "streamCancellation": false,
          "throughput": {
            "p50": 122,
            "p75": 82,
            "p90": 56,
            "p95": 45,
            "p99": 28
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
          "cacheHitRate": 0.9376216789504815,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 69,
            "p90": 55,
            "p95": 47,
            "p99": 34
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
          "cacheHitRate": 0.8666225669819523,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 86,
            "p90": 57,
            "p95": 39,
            "p99": 16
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
          "cacheHitRate": 0.9553761980652077,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 77,
            "p90": 46,
            "p95": 33,
            "p99": 15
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
          "cacheHitRate": 0.954438936373866,
          "streamCancellation": false,
          "throughput": {
            "p50": 147,
            "p75": 117,
            "p90": 80.1,
            "p95": 62,
            "p99": 42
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
          "cacheHitRate": 0.8870770068143512,
          "streamCancellation": false,
          "throughput": {
            "p50": 263,
            "p75": 143,
            "p90": 73,
            "p95": 43,
            "p99": 15.93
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
          "cacheHitRate": 0.9516053524971737,
          "streamCancellation": false,
          "throughput": {
            "p50": 113,
            "p75": 93,
            "p90": 71,
            "p95": 57,
            "p99": 36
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
          "cacheHitRate": 0.961120652359053,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 132,
            "p90": 97,
            "p95": 78.55,
            "p99": 41.91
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
          "cacheHitRate": 0.9252378670682456,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 128,
            "p90": 89,
            "p95": 72,
            "p99": 45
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
          "cacheHitRate": 0.8303395793529937,
          "streamCancellation": true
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
          "cacheHitRate": 0.8963207824979544,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 106,
            "p90": 77,
            "p95": 65,
            "p99": 46
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.07,
            0.0091,
            0.12
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4da5303c-fd8d-49a2-a213-bd03563bf5a5",
          "cacheHitRate": 0.9015170246150132,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 115,
            "p90": 83,
            "p95": 70,
            "p99": 43
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.072,
            0.02,
            0.175
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "762221f2-f237-4466-adc7-f14272e5207d",
          "cacheHitRate": 0.8369552782540448,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 103,
            "p90": 82,
            "p95": 71,
            "p99": 48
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
          "cacheHitRate": 0.9539203858013839,
          "streamCancellation": false,
          "throughput": {
            "p50": 136,
            "p75": 104,
            "p90": 78,
            "p95": 64,
            "p99": 36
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
          "cacheHitRate": 0.9584977584579994,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 133,
            "p90": 82.1,
            "p95": 59,
            "p99": 25.91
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
          "endpointId": "0a268e1a-9ce8-431a-9dde-1417762c817b",
          "cacheHitRate": 0.9778873474804447,
          "streamCancellation": true,
          "throughput": {
            "p50": 172,
            "p75": 118,
            "p90": 80,
            "p95": 63,
            "p99": 39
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
          "cacheHitRate": 0.9603346942868024,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 141,
            "p90": 106,
            "p95": 86.55,
            "p99": 53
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
          "cacheHitRate": 0.9706224966798639,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 56,
            "p90": 33,
            "p95": 25,
            "p99": 10.71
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
          "cacheHitRate": 0.9136181359151732,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 123,
            "p90": 89,
            "p95": 76,
            "p99": 50.91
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
          "cacheHitRate": 0.9549501683948202,
          "streamCancellation": false,
          "throughput": {
            "p50": 216,
            "p75": 123.75,
            "p90": 81,
            "p95": 60,
            "p99": 29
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
          "cacheHitRate": 0.9257975983422365,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 149,
            "p90": 113.1,
            "p95": 94,
            "p99": 62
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
          "cacheHitRate": 0.9500175594170279,
          "streamCancellation": false,
          "throughput": {
            "p50": 197,
            "p75": 174,
            "p90": 144.1,
            "p95": 124,
            "p99": 70.91
          }
        },
        {
          "provider": "Together",
          "tag": "together/spot",
          "tier": null,
          "rates": [
            0.09,
            0.0015,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "af95cb8e-0b56-46b8-b078-85751ea25285",
          "cacheHitRate": 0.9551533871150685,
          "streamCancellation": true,
          "throughput": {
            "p50": 289,
            "p75": 234,
            "p90": 180,
            "p95": 147.55,
            "p99": 87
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
          "cacheHitRate": 0.931368631303662,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 138,
            "p90": 86,
            "p95": 65,
            "p99": 35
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
          "cacheHitRate": 0.9305817187225439,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 121,
            "p90": 95,
            "p95": 83,
            "p99": 61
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
          "cacheHitRate": 0.948990390439296,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 133,
            "p90": 99,
            "p95": 77,
            "p99": 41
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
          "cacheHitRate": 0.9519168941602623,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 112,
            "p90": 80,
            "p95": 65,
            "p99": 39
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
          "cacheHitRate": 0.8955640883200356,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 134,
            "p90": 85,
            "p95": 59,
            "p99": 19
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
          "cacheHitRate": 0.9288575093376931,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 111,
            "p90": 85,
            "p95": 74,
            "p99": 51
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
          "cacheHitRate": 0.9319155805943051,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 125,
            "p90": 83,
            "p95": 68,
            "p99": 44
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
          "cacheHitRate": 0.9264362271850929,
          "streamCancellation": false,
          "throughput": {
            "p50": 156,
            "p75": 127,
            "p90": 90,
            "p95": 63,
            "p99": 34.76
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
          "cacheHitRate": 0.8395118025329337,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 49,
            "p90": 24.8,
            "p95": 16.4,
            "p99": 11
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
          "cacheHitRate": 0.9416237466718475,
          "streamCancellation": false,
          "throughput": {
            "p50": 224,
            "p75": 160,
            "p90": 112,
            "p95": 90,
            "p99": 48.91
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
          "cacheHitRate": 0.9572745987576637,
          "streamCancellation": false,
          "throughput": {
            "p50": 174,
            "p75": 122,
            "p90": 91,
            "p95": 77,
            "p99": 53
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream",
          "tier": null,
          "rates": [
            0.11,
            0.012,
            0.1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "5d7134a4-93a1-4fcc-a47d-fb2b6672b14d",
          "cacheHitRate": 0.9314483341861781,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 112,
            "p90": 89,
            "p95": 76,
            "p99": 34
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
          "cacheHitRate": 0.9333035523723017,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 105,
            "p90": 73,
            "p95": 58,
            "p99": 31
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
          "cacheHitRate": 0.9281658841986714,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 58,
            "p90": 35.2,
            "p95": 25,
            "p99": 16.92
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
          "cacheHitRate": 0.9151505475602194,
          "streamCancellation": false,
          "throughput": {
            "p50": 212,
            "p75": 141,
            "p90": 93,
            "p95": 77,
            "p99": 50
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
          "cacheHitRate": 0.9485348396983196,
          "streamCancellation": false,
          "throughput": {
            "p50": 254,
            "p75": 191,
            "p90": 136,
            "p95": 111,
            "p99": 56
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
          "cacheHitRate": 0.885181447765955,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 113,
            "p90": 94,
            "p95": 83,
            "p99": 57
          }
        },
        {
          "provider": "Anyscale",
          "tag": "anyscale/fp8",
          "tier": null,
          "rates": [
            0.135,
            0.0027,
            0.3168
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c21d5ca7-20b4-45e0-8ee3-d15c02fe1de4",
          "cacheHitRate": 0.9576883981398423,
          "streamCancellation": false,
          "throughput": {
            "p50": 195,
            "p75": 135,
            "p90": 90,
            "p95": 76,
            "p99": 49.91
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
          "cacheHitRate": 0.9457215597575653,
          "streamCancellation": true,
          "throughput": {
            "p50": 206,
            "p75": 162,
            "p90": 120,
            "p95": 105.55,
            "p99": 76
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
          "cacheHitRate": 0.9431620292591099,
          "streamCancellation": true,
          "throughput": {
            "p50": 205,
            "p75": 159,
            "p90": 120,
            "p95": 105,
            "p99": 77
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
          "cacheHitRate": 0.9279192451611322,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 103,
            "p90": 77,
            "p95": 64,
            "p99": 42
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
          "cacheHitRate": 0.9610914380851212,
          "streamCancellation": true,
          "throughput": {
            "p50": 220,
            "p75": 156,
            "p90": 104,
            "p95": 78,
            "p99": 42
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
          "cacheHitRate": 0.943715595039126,
          "streamCancellation": true,
          "throughput": {
            "p50": 237,
            "p75": 184,
            "p90": 122,
            "p95": 93.55,
            "p99": 49.91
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
          "cacheHitRate": 0.9464103416199309,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 148,
            "p90": 100,
            "p95": 75,
            "p99": 27
          }
        },
        {
          "provider": "DeepSeek",
          "tag": "deepseek",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "e7ede340-9e3d-4cc4-a34f-ef157733eb04",
          "cacheHitRate": 0.9589624087292643,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 114,
            "p90": 80,
            "p95": 65,
            "p99": 41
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
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.154,
            0.012,
            0.191
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "725f32d8-566a-49fb-90d1-549e6f6205af",
          "cacheHitRate": 0.9555306319631872,
          "streamCancellation": true,
          "throughput": {
            "p50": 228,
            "p75": 182,
            "p90": 138,
            "p95": 114,
            "p99": 76
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.165,
            0.0033,
            0.66
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "f8d12c49-75fc-46a2-b80e-36f9eaa819d1",
          "cacheHitRate": 0.9673072662748091,
          "streamCancellation": false,
          "throughput": {
            "p50": 152,
            "p75": 115,
            "p90": 78,
            "p95": 59,
            "p99": 37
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
          "cacheHitRate": 0.9225947337280663,
          "streamCancellation": false,
          "throughput": {
            "p50": 163,
            "p75": 121.25,
            "p90": 80,
            "p95": 58,
            "p99": 28.61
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
          "cacheHitRate": 0.8982997053623738,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 156,
            "p90": 118.8,
            "p95": 97.4,
            "p99": 61.28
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
          "cacheHitRate": 0.938713185076915,
          "streamCancellation": true,
          "throughput": {
            "p50": 373,
            "p75": 282,
            "p90": 192,
            "p95": 144,
            "p99": 71.91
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
          "cacheHitRate": 0.1756800033784616,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 69.75,
            "p90": 46,
            "p95": 36,
            "p99": 18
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
          "cacheHitRate": 0.9154976877459491,
          "streamCancellation": true,
          "throughput": {
            "p50": 350,
            "p75": 262,
            "p90": 187,
            "p95": 156,
            "p99": 96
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
          "cacheHitRate": 0.9523786478350426,
          "streamCancellation": true,
          "throughput": {
            "p50": 243,
            "p75": 201,
            "p90": 148,
            "p95": 111,
            "p99": 40.91
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us",
          "tier": null,
          "rates": [
            0.25,
            0.005,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e50df71f-ef5d-4d90-b73c-a0d9795ee6f4",
          "cacheHitRate": 0.9401879703069502,
          "streamCancellation": true,
          "throughput": {
            "p50": 230,
            "p75": 157.75,
            "p90": 99,
            "p95": 77,
            "p99": 28.95
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten",
          "tier": null,
          "rates": [
            0.25,
            0.005,
            1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2ef6dca1-9533-4b80-b30d-9f438cea7181",
          "cacheHitRate": 0.8769216402886728,
          "streamCancellation": true,
          "throughput": {
            "p50": 218,
            "p75": 163,
            "p90": 116,
            "p95": 89,
            "p99": 46.91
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
          "cacheHitRate": 0.9487673756997501,
          "streamCancellation": true,
          "throughput": {
            "p50": 417,
            "p75": 284,
            "p90": 186.1,
            "p95": 133,
            "p99": 54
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
          "cacheHitRate": 0.9367125666352629,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 167,
            "p90": 118,
            "p95": 92,
            "p99": 49
          }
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
          "cacheHitRate": 0.9380362186116593,
          "streamCancellation": true,
          "throughput": {
            "p50": 522,
            "p75": 322,
            "p90": 169,
            "p95": 112,
            "p99": 54.91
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
          "cacheHitRate": 0.9472476313135967,
          "streamCancellation": true,
          "throughput": {
            "p50": 263,
            "p75": 173,
            "p90": 126,
            "p95": 100.6,
            "p99": 66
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
          "cacheHitRate": 0.9729689433675892,
          "streamCancellation": true,
          "throughput": {
            "p50": 272,
            "p75": 177,
            "p90": 107,
            "p95": 73,
            "p99": 33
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
          "cacheHitRate": 0.9296552590402232,
          "streamCancellation": true,
          "throughput": {
            "p50": 523,
            "p75": 356,
            "p90": 252,
            "p95": 207,
            "p99": 133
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
          "cacheHitRate": 0.9003726908765618,
          "streamCancellation": true,
          "throughput": {
            "p50": 411,
            "p75": 297,
            "p90": 211,
            "p95": 189.2,
            "p99": 120.04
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
          "cacheHitRate": 0.942984482072335,
          "streamCancellation": true,
          "throughput": {
            "p50": 481,
            "p75": 355.25,
            "p90": 252.7,
            "p95": 191.85,
            "p99": 105.48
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
          "cacheHitRate": 0.941857376921106,
          "streamCancellation": true,
          "throughput": {
            "p50": 498,
            "p75": 338,
            "p90": 223,
            "p95": 171,
            "p99": 24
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
          "cacheHitRate": 0.37964934101944653,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 96,
            "p90": 61,
            "p95": 47,
            "p99": 23.99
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
          "cacheHitRate": 0.9051971757606746,
          "streamCancellation": false,
          "throughput": {
            "p50": 443,
            "p75": 297,
            "p90": 194,
            "p95": 148,
            "p99": 55.4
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
          "cacheHitRate": 0.8479642582912195,
          "streamCancellation": false,
          "throughput": {
            "p50": 455,
            "p75": 322.75,
            "p90": 210.6,
            "p95": 178,
            "p99": 122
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
          "cacheHitRate": 0.7589403798529946,
          "streamCancellation": false,
          "throughput": {
            "p50": 627.5,
            "p75": 377.25,
            "p90": 247,
            "p95": 175.1,
            "p99": 103.21
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 2,
      "volume": "26T",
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
          "cacheHitRate": 0.8075194314120929,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 103,
            "p90": 80,
            "p95": 69,
            "p99": 50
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
          "cacheHitRate": 0.8103092881575162,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 79,
            "p90": 66,
            "p95": 59,
            "p99": 44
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
          "cacheHitRate": 0.7911194186671126,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 108,
            "p90": 84,
            "p95": 70,
            "p99": 48
          }
        },
        {
          "provider": "OpenInference",
          "tag": "open-inference/fp4",
          "tier": null,
          "rates": [
            0.048,
            0.0087,
            0.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5da347b4-d5bd-45c1-a2dc-ad46a57112bd",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 84.5,
            "p75": 67,
            "p90": 59,
            "p95": 50,
            "p99": 33.51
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
          "cacheHitRate": 0.8247727061398717,
          "streamCancellation": false,
          "throughput": {
            "p50": 149,
            "p75": 99,
            "p90": 70,
            "p95": 55,
            "p99": 30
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
          "cacheHitRate": 0.9250332581015662,
          "streamCancellation": false,
          "throughput": {
            "p50": 163,
            "p75": 119,
            "p90": 89,
            "p95": 77,
            "p99": 54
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
          "cacheHitRate": 0.9210007359674979,
          "streamCancellation": true,
          "throughput": {
            "p50": 253,
            "p75": 189,
            "p90": 131,
            "p95": 106,
            "p99": 58
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.056,
            0.0012,
            0.226
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "6b6dd19c-9bdc-4d62-b0ef-5d663bdb3efb",
          "cacheHitRate": 0.9154530733523542,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 83,
            "p90": 51,
            "p95": 36,
            "p99": 18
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
          "cacheHitRate": 0.9620186414951318,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 113,
            "p90": 90,
            "p95": 80,
            "p99": 60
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
          "cacheHitRate": 0.7914896966267365,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 110,
            "p90": 86,
            "p95": 73,
            "p99": 52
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
          "cacheHitRate": 0.7628002344457426,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 92,
            "p90": 69,
            "p95": 56,
            "p99": 39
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
          "cacheHitRate": 0.8430912929836615,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 107,
            "p90": 82,
            "p95": 68,
            "p99": 44.91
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
          "cacheHitRate": 0.8963245067280149,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 134,
            "p90": 104,
            "p95": 85,
            "p99": 52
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
          "cacheHitRate": 0.8913502116265387,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 99,
            "p90": 61.1,
            "p95": 44,
            "p99": 22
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
          "cacheHitRate": 0.9478639420082645,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 142,
            "p90": 97,
            "p95": 75,
            "p99": 45.91
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "c26e4e2a-a739-4930-b69e-c454c9d4ae21",
          "cacheHitRate": 0.3570998048339166,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 41,
            "p90": 33,
            "p95": 28,
            "p99": 19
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
          "cacheHitRate": 0.8607995775009436,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 68,
            "p90": 48,
            "p95": 37,
            "p99": 11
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
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8f31c510-c6ab-4ce3-9c0d-162d2d78fe02",
          "cacheHitRate": 0,
          "streamCancellation": true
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
          "cacheHitRate": 0,
          "streamCancellation": true
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.09,
            0.0018,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "7be9abfd-5172-47b6-8950-0fc8c98318e6",
          "cacheHitRate": 0.9487129554969483,
          "streamCancellation": false,
          "throughput": {
            "p50": 199,
            "p75": 139,
            "p90": 92,
            "p95": 76,
            "p99": 44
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
          "cacheHitRate": 0.9145866764028143,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 124,
            "p90": 91,
            "p95": 81,
            "p99": 61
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
          "cacheHitRate": 0.8949721904430563,
          "streamCancellation": true,
          "throughput": {
            "p50": 208,
            "p75": 145,
            "p90": 104,
            "p95": 79,
            "p99": 45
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
          "cacheHitRate": 0.9527173686272397,
          "streamCancellation": false,
          "throughput": {
            "p50": 161,
            "p75": 112,
            "p90": 80,
            "p95": 68,
            "p99": 44.66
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
          "cacheHitRate": 0.9143253073294151,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 129,
            "p90": 101,
            "p95": 80,
            "p99": 58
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
          "cacheHitRate": 0.915788599744986,
          "streamCancellation": false,
          "throughput": {
            "p50": 260,
            "p75": 205,
            "p90": 152,
            "p95": 124,
            "p99": 74
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.0098,
            0.56
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "0952b9e3-8358-4245-b7a1-93e7dafbd81a",
          "cacheHitRate": 0.903771677627064,
          "streamCancellation": false,
          "throughput": {
            "p50": 170,
            "p75": 132,
            "p90": 102,
            "p95": 85,
            "p99": 58
          }
        },
        {
          "provider": "Anyscale",
          "tag": "anyscale/fp8",
          "tier": null,
          "rates": [
            0.144,
            0.00288,
            0.576
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "079a58bc-0184-40b5-87ad-235e08a7ae5b",
          "cacheHitRate": 0.9616608111305587,
          "streamCancellation": false,
          "throughput": {
            "p50": 190,
            "p75": 143,
            "p90": 110,
            "p95": 94,
            "p99": 65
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
          "cacheHitRate": 0.9079104307304328,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 89,
            "p90": 60.8,
            "p95": 47,
            "p99": 28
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
          "cacheHitRate": 0.8932745774818089,
          "streamCancellation": true,
          "throughput": {
            "p50": 172,
            "p75": 113,
            "p90": 78,
            "p95": 55,
            "p99": 24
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
          "cacheHitRate": 0.8993486525861036,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 120,
            "p90": 80,
            "p95": 57.55,
            "p99": 7.11
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.166,
            0.013,
            0.266
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "e768a23f-2848-4af0-a7c0-c02cf79ed41c",
          "cacheHitRate": 0.9496780169376122,
          "streamCancellation": true,
          "throughput": {
            "p50": 253,
            "p75": 167,
            "p90": 118,
            "p95": 96,
            "p99": 65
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
          "endpointId": "ca094cda-a75e-4d5f-bb36-4758e79f4d18",
          "cacheHitRate": 0.8056613225677005,
          "streamCancellation": true,
          "throughput": {
            "p50": 131,
            "p75": 103,
            "p90": 70,
            "p95": 58,
            "p99": 41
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
          "cacheHitRate": 0.9657747599860832,
          "streamCancellation": false,
          "throughput": {
            "p50": 131,
            "p75": 101,
            "p90": 73,
            "p95": 57,
            "p99": 36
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
          "cacheHitRate": 0.9414254309267625,
          "streamCancellation": true,
          "throughput": {
            "p50": 269,
            "p75": 192,
            "p90": 133,
            "p95": 103,
            "p99": 56.91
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
          "cacheHitRate": 0.9748996457054152,
          "streamCancellation": true,
          "throughput": {
            "p50": 212,
            "p75": 140,
            "p90": 87,
            "p95": 50.55,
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
          "cacheHitRate": 0.9059542291277976,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 113,
            "p90": 77,
            "p95": 64,
            "p99": 48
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
          "cacheHitRate": 0.5458262311022077,
          "streamCancellation": false,
          "throughput": {
            "p50": 129,
            "p75": 104,
            "p90": 62,
            "p95": 40.85,
            "p99": 16.94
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
          "cacheHitRate": 0.923753138075535,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 102,
            "p90": 69.1,
            "p95": 57.05,
            "p99": 39.22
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
          "cacheHitRate": 0.9623036412370187,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 136,
            "p90": 101,
            "p95": 83,
            "p99": 46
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
          "endpointId": "b04c551c-e098-4fb6-8403-f8032c02dc76",
          "cacheHitRate": 0.932820620942282,
          "streamCancellation": true,
          "throughput": {
            "p50": 333,
            "p75": 249,
            "p90": 152.8,
            "p95": 122,
            "p99": 72.67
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
          "cacheHitRate": 0.7850252185194707,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 66,
            "p90": 48,
            "p95": 38.25,
            "p99": 25.85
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
          "cacheHitRate": 0.6025216227655763,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 37,
            "p90": 28,
            "p95": 24,
            "p99": 15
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
          "cacheHitRate": 0.9167041444918569,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 100,
            "p90": 59.4,
            "p95": 39.2,
            "p99": 22.88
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
          "cacheHitRate": 0.9520979543939012,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 136,
            "p90": 95,
            "p95": 75,
            "p99": 45.19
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
          "cacheHitRate": 0.9664451682346754,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 117,
            "p90": 98,
            "p95": 87,
            "p99": 61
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
          "endpointId": "b7371050-21e6-47a4-b538-ff56d9aa2eb6",
          "cacheHitRate": 0.8423307971023318,
          "streamCancellation": true,
          "throughput": {
            "p50": 208.5,
            "p75": 155,
            "p90": 119.7,
            "p95": 100,
            "p99": 64.35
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
          "cacheHitRate": 0.6944285175952712,
          "streamCancellation": true,
          "throughput": {
            "p50": 192,
            "p75": 156,
            "p90": 100,
            "p95": 74,
            "p99": 61.79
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
          "cacheHitRate": 0.9391782144839472,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 146,
            "p90": 118,
            "p95": 94,
            "p99": 59.26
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
          "cacheHitRate": 0.8341701231343285,
          "streamCancellation": true,
          "throughput": {
            "p50": 81.5,
            "p75": 67,
            "p90": 58,
            "p95": 55,
            "p99": 48.41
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
          "cacheHitRate": 0.7885065603001982,
          "streamCancellation": true,
          "throughput": {
            "p50": 382,
            "p75": 288,
            "p90": 183,
            "p95": 143,
            "p99": 81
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
          "cacheHitRate": 0.8566325666777879,
          "streamCancellation": true,
          "throughput": {
            "p50": 279,
            "p75": 204.25,
            "p90": 159,
            "p95": 121.1,
            "p99": 60.99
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
          "cacheHitRate": 0.7083943663191303,
          "streamCancellation": true,
          "throughput": {
            "p50": 513,
            "p75": 436,
            "p90": 279.1,
            "p95": 189,
            "p99": 135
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
          "cacheHitRate": 0.7873712727720167,
          "streamCancellation": true,
          "throughput": {
            "p50": 274,
            "p75": 216,
            "p90": 169,
            "p95": 141,
            "p99": 93
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            0.6,
            0.014,
            2.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "007b95bb-8801-418c-9e63-befebc714fe0",
          "cacheHitRate": 0.8850542173909474,
          "streamCancellation": true,
          "throughput": {
            "p50": 625,
            "p75": 358,
            "p90": 216,
            "p95": 161.45,
            "p99": 91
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
          "cacheHitRate": 0.9509127579655794,
          "streamCancellation": true,
          "throughput": {
            "p50": 637.5,
            "p75": 368.25,
            "p90": 249.7,
            "p95": 205.15,
            "p99": 138.61
          }
        }
      ]
    },
    {
      "id": "tencent/hy4.1-flash",
      "name": "Hy4.1 flash",
      "rank": 3,
      "volume": "24.1T",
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
          "cacheHitRate": 0.9435425028459751,
          "streamCancellation": false,
          "throughput": {
            "p50": 67.5,
            "p75": 39,
            "p90": 24,
            "p95": 19,
            "p99": 12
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
          "cacheHitRate": 0.8728549258721152,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 79,
            "p90": 50,
            "p95": 37,
            "p99": 24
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
          "cacheHitRate": 0.9288180001731852,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 76,
            "p90": 54,
            "p95": 43,
            "p99": 24.38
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
          "cacheHitRate": 0.9561058811037023,
          "streamCancellation": false,
          "throughput": {
            "p50": 42,
            "p75": 31,
            "p90": 25,
            "p95": 22,
            "p99": 11.52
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
          "streamCancellation": true
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "rank": 4,
      "volume": "8.55T",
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
          "cacheHitRate": 0.818637497626752,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 122,
            "p90": 97,
            "p95": 84,
            "p99": 62
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.09,
            0.0018,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "d1f43d02-0a4e-4ada-8b10-402652b8628f",
          "cacheHitRate": 0.9295598357408341,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 87,
            "p90": 67,
            "p95": 57,
            "p99": 40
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
          "cacheHitRate": 0.8996140167529569,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 128,
            "p90": 113,
            "p95": 102,
            "p99": 76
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
          "cacheHitRate": 0.8450524876231228,
          "streamCancellation": true,
          "throughput": {
            "p50": 152,
            "p75": 131,
            "p90": 114,
            "p95": 104,
            "p99": 84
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
          "cacheHitRate": 0.848283193311972,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 60,
            "p90": 40,
            "p95": 33,
            "p99": 23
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
          "cacheHitRate": 0.8916744397790138,
          "streamCancellation": false,
          "throughput": {
            "p50": 172,
            "p75": 124,
            "p90": 87,
            "p95": 69,
            "p99": 42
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
          "cacheHitRate": 0.8943240393101032,
          "streamCancellation": true,
          "throughput": {
            "p50": 167.5,
            "p75": 125,
            "p90": 91,
            "p95": 72,
            "p99": 39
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
          "cacheHitRate": 0.9191524925817165,
          "streamCancellation": true,
          "throughput": {
            "p50": 245,
            "p75": 160,
            "p90": 115,
            "p95": 92,
            "p99": 50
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
          "cacheHitRate": 0.8375762281609859,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 91,
            "p90": 74,
            "p95": 66,
            "p99": 54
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
          "cacheHitRate": 0.8640679121931099,
          "streamCancellation": true,
          "throughput": {
            "p50": 174,
            "p75": 122,
            "p90": 85,
            "p95": 68,
            "p99": 46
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
          "cacheHitRate": 0.8666964505982784,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 85,
            "p90": 69,
            "p95": 62,
            "p99": 48.05
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.186,
            0.004,
            0.745
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4079f024-896f-43c9-8d36-31fd9d370c6c",
          "cacheHitRate": 0.8061586152693148,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 60,
            "p90": 36,
            "p95": 26,
            "p99": 16
          }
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
          "cacheHitRate": 0.8929046897527892,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 125,
            "p90": 97,
            "p95": 84,
            "p99": 64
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
          "cacheHitRate": 0.9273529469660095,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 130,
            "p90": 101,
            "p95": 85,
            "p99": 48.91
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
          "cacheHitRate": 0.9399918812122302,
          "streamCancellation": true,
          "throughput": {
            "p50": 195,
            "p75": 128,
            "p90": 85,
            "p95": 68.55,
            "p99": 42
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
          "cacheHitRate": 0.8212553533640861,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 95,
            "p90": 76,
            "p95": 68,
            "p99": 56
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
          "cacheHitRate": 0.9152053163360169,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 141,
            "p90": 109,
            "p95": 94,
            "p99": 66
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
          "cacheHitRate": 0.8677997643362738,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 126,
            "p90": 91,
            "p95": 77,
            "p99": 47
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
          "cacheHitRate": 0.8824557847345138,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 60,
            "p90": 48,
            "p95": 41,
            "p99": 24.36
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
          "cacheHitRate": 0.6761136473195516,
          "streamCancellation": true,
          "throughput": {
            "p50": 229.5,
            "p75": 198,
            "p90": 152.4,
            "p95": 125.1,
            "p99": 53.17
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
          "cacheHitRate": 0.880011358335843,
          "streamCancellation": true,
          "throughput": {
            "p50": 400,
            "p75": 285,
            "p90": 203.1,
            "p95": 161,
            "p99": 92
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
          "cacheHitRate": 0.4776568563000939,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 33,
            "p90": 24,
            "p95": 20.55,
            "p99": 17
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
          "cacheHitRate": 0.92367948375003,
          "streamCancellation": true,
          "throughput": {
            "p50": 250,
            "p75": 201,
            "p90": 141.2,
            "p95": 108.1,
            "p99": 85.34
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
          "cacheHitRate": 0.7194840338299134,
          "streamCancellation": true,
          "throughput": {
            "p50": 234,
            "p75": 193,
            "p90": 130,
            "p95": 111,
            "p99": 54.75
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
          "cacheHitRate": 0.8079170224187514,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 135,
            "p90": 104.3,
            "p95": 64.95,
            "p99": 45.53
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
          "cacheHitRate": 0.6292201169519215,
          "streamCancellation": true,
          "throughput": {
            "p50": 109.5,
            "p75": 87.5,
            "p90": 70.4,
            "p95": 60.6,
            "p99": 51.04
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
          "cacheHitRate": 0.8961515199522325,
          "streamCancellation": true,
          "throughput": {
            "p50": 418,
            "p75": 297,
            "p90": 215,
            "p95": 181,
            "p99": 105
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
          "cacheHitRate": 0.813020789641032,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 147,
            "p90": 122.6,
            "p95": 103.8,
            "p99": 86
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
          "cacheHitRate": 0.6737216713976103,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 99.25,
            "p90": 86,
            "p95": 80.3,
            "p99": 74.03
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
          "cacheHitRate": 0.6272313249570086,
          "streamCancellation": true,
          "throughput": {
            "p50": 173.5,
            "p75": 142.25,
            "p90": 130,
            "p95": 123.3,
            "p99": 107.59
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "rank": 5,
      "volume": "6.62T",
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
          "cacheHitRate": 0.6507619588240408,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 36,
            "p90": 26,
            "p95": 21,
            "p99": 15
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
          "cacheHitRate": 0.8311305307310632,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 98,
            "p90": 54,
            "p95": 40,
            "p99": 26
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream/nvfp4",
          "tier": null,
          "rates": [
            0.05,
            0.03,
            0.12
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "04e6c4a9-e7dc-4cc5-8b51-cdc18f867992",
          "cacheHitRate": 0.8067681680507945,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 86,
            "p90": 65,
            "p95": 56,
            "p99": 35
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
          "cacheHitRate": 0.7087448646459641,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 68,
            "p90": 50,
            "p95": 41,
            "p99": 26.91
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
          "cacheHitRate": 0.9131149347483454,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 49,
            "p90": 37,
            "p95": 31,
            "p99": 17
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
          "cacheHitRate": 0.7961447388823644,
          "streamCancellation": false,
          "throughput": {
            "p50": 98,
            "p75": 85,
            "p90": 67,
            "p95": 57,
            "p99": 42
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
          "cacheHitRate": 0.6474668723057694,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 107,
            "p90": 77,
            "p95": 53,
            "p99": 25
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
          "cacheHitRate": 0.8049747590502044,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 78,
            "p90": 53.4,
            "p95": 41,
            "p99": 26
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
          "cacheHitRate": 0.7086881192959676,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 41,
            "p90": 31,
            "p95": 27,
            "p99": 18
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
          "cacheHitRate": 0.7873510349216778,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 68,
            "p90": 50,
            "p95": 38,
            "p99": 17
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
          "cacheHitRate": 0.8657591625749944,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 84,
            "p90": 52,
            "p95": 36,
            "p99": 14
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
          "cacheHitRate": 0.8148343707927992,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 42,
            "p90": 31,
            "p95": 25,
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
          "cacheHitRate": 0.7395300229795952,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 82,
            "p90": 66,
            "p95": 55,
            "p99": 34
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
          "cacheHitRate": 0.7671419803342062,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 85,
            "p90": 71,
            "p95": 62,
            "p99": 52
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
          "cacheHitRate": 0.7251283467494481,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 52,
            "p90": 42,
            "p95": 36,
            "p99": 24.02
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
          "cacheHitRate": 0.8869944530204775,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 124,
            "p90": 96,
            "p95": 80,
            "p99": 55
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
          "cacheHitRate": 0.8896582446592021,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 103,
            "p90": 68,
            "p95": 49,
            "p99": 25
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
          "cacheHitRate": 0.6806910618982767,
          "streamCancellation": true,
          "throughput": {
            "p50": 38,
            "p75": 15,
            "p90": 7,
            "p95": 5,
            "p99": 3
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
          "cacheHitRate": 0.8947085412192762,
          "streamCancellation": false,
          "throughput": {
            "p50": 173,
            "p75": 92,
            "p90": 73,
            "p95": 63,
            "p99": 32.06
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
          "cacheHitRate": 0.7392771694891129,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 78,
            "p90": 58,
            "p95": 48,
            "p99": 36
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
          "cacheHitRate": 0.4761262764713536,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 97.5,
            "p90": 67,
            "p95": 58.4,
            "p99": 40.26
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
          "cacheHitRate": 0.7152656891689723,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 74,
            "p90": 59,
            "p95": 51,
            "p99": 38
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
          "cacheHitRate": 0.9177579198615187,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 81,
            "p90": 59,
            "p95": 49,
            "p99": 34
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.129855,
            0.025971,
            0.43285
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "49ac1aa8-9ae7-4212-b505-ef0e91dfc9d7",
          "cacheHitRate": 0.7093892649225189,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 35,
            "p90": 29,
            "p95": 23.85,
            "p99": 14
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
          "cacheHitRate": 0.7637720247072498,
          "streamCancellation": true,
          "throughput": {
            "p50": 88,
            "p75": 74,
            "p90": 61,
            "p95": 54,
            "p99": 40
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
          "cacheHitRate": 0.7759976497181187,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 76,
            "p90": 62,
            "p95": 53,
            "p99": 35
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
          "cacheHitRate": 0.7790251351942423,
          "streamCancellation": true,
          "throughput": {
            "p50": 21,
            "p75": 18,
            "p90": 13.5,
            "p95": 11.5,
            "p99": 9.55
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
          "cacheHitRate": 0.7596890706178012,
          "streamCancellation": true,
          "throughput": {
            "p50": 283,
            "p75": 211.25,
            "p90": 175,
            "p95": 153,
            "p99": 70.25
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
          "cacheHitRate": 0.6251690241040083,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 34,
            "p90": 29,
            "p95": 22,
            "p99": 20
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
          "cacheHitRate": 0.8277639731619914,
          "streamCancellation": false,
          "throughput": {
            "p50": 243,
            "p75": 156,
            "p90": 80,
            "p95": 65,
            "p99": 47.34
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
          "cacheHitRate": 0.8745612475496759,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 85,
            "p90": 68,
            "p95": 57,
            "p99": 38.91
          }
        },
        {
          "provider": "OpenInference",
          "tag": "open-inference/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.035,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "bd0939a3-6374-4d3c-ac5c-4669252d7527",
          "cacheHitRate": 0.8483112165753708,
          "streamCancellation": true,
          "throughput": {
            "p50": 361,
            "p75": 231,
            "p90": 126.1,
            "p95": 84.55,
            "p99": 25.91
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
          "cacheHitRate": 0.6125091417940652,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 68.75,
            "p90": 43,
            "p95": 33,
            "p99": 23.91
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
          "cacheHitRate": 0.7612407829346056,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 137,
            "p90": 107,
            "p95": 91,
            "p99": 60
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
          "cacheHitRate": 0.8361582493951877,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 126,
            "p90": 65,
            "p95": 48,
            "p99": 31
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
          "cacheHitRate": 0.7899377794824606,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 153,
            "p90": 128,
            "p95": 107,
            "p99": 66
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
          "cacheHitRate": 0.740701074334168,
          "streamCancellation": true,
          "throughput": {
            "p50": 109.5,
            "p75": 63,
            "p90": 49,
            "p95": 39,
            "p99": 23.55
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1a652828-0813-4a86-8af1-b13f503b59ce",
          "cacheHitRate": 0.9060690624756552,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 137,
            "p90": 107,
            "p95": 91,
            "p99": 59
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
          "cacheHitRate": 0.9017376444387146,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 75,
            "p90": 59,
            "p95": 50,
            "p99": 35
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
          "cacheHitRate": 0.3554904333295513,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 39,
            "p90": 33,
            "p95": 28,
            "p99": 19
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
          "cacheHitRate": 0.6939771439506925,
          "streamCancellation": false,
          "throughput": {
            "p50": 68,
            "p75": 39,
            "p90": 21,
            "p95": 15,
            "p99": 8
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
          "cacheHitRate": 0.4935012821089568,
          "streamCancellation": true,
          "throughput": {
            "p50": 14,
            "p75": 12,
            "p90": 10,
            "p95": 9,
            "p99": 8.69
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
          "cacheHitRate": 0.39116976144285504,
          "streamCancellation": true,
          "throughput": {
            "p50": 14,
            "p75": 10,
            "p90": 9,
            "p95": 9,
            "p99": 8.5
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
          "cacheHitRate": 0.782887257557079,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 164,
            "p90": 120,
            "p95": 95,
            "p99": 61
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
          "cacheHitRate": 0.723382923725131,
          "streamCancellation": true,
          "throughput": {
            "p50": 182.5,
            "p75": 144,
            "p90": 106,
            "p95": 86,
            "p99": 58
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
          "cacheHitRate": 0.7111973482662565,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 102.25,
            "p90": 70,
            "p95": 48.25,
            "p99": 24.85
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
          "cacheHitRate": 0.8152476168104222,
          "streamCancellation": true,
          "throughput": {
            "p50": 222,
            "p75": 174,
            "p90": 118,
            "p95": 89,
            "p99": 42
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
          "cacheHitRate": 0.7992963700043583,
          "streamCancellation": true,
          "throughput": {
            "p50": 319,
            "p75": 264,
            "p90": 227,
            "p95": 203,
            "p99": 173.14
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
          "cacheHitRate": 0.8066659043898253,
          "streamCancellation": true,
          "throughput": {
            "p50": 296.5,
            "p75": 209,
            "p90": 155,
            "p95": 129,
            "p99": 83
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "rank": 6,
      "volume": "5.64T",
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
          "cacheHitRate": 0.8682956205642306,
          "streamCancellation": false,
          "throughput": {
            "p50": 25,
            "p75": 17,
            "p90": 10,
            "p95": 7,
            "p99": 3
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
          "cacheHitRate": 0.8395705207595079,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 42,
            "p90": 30,
            "p95": 18,
            "p99": 9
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
          "cacheHitRate": 0.9484436108599453,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 94,
            "p90": 70,
            "p95": 55,
            "p99": 29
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
          "cacheHitRate": 0.9478821060634557,
          "streamCancellation": false,
          "throughput": {
            "p50": 157.5,
            "p75": 133,
            "p90": 112,
            "p95": 95,
            "p99": 59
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
          "cacheHitRate": 0.9652859814232624,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 77,
            "p90": 51,
            "p95": 38,
            "p99": 20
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
          "cacheHitRate": 0.8672599614983486,
          "streamCancellation": true,
          "throughput": {
            "p50": 101,
            "p75": 79,
            "p90": 60,
            "p95": 50,
            "p99": 35
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            0.99,
            0.1,
            7
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ebc840ab-8c6a-4b8f-96cd-82b3fb2694c9",
          "cacheHitRate": 0.9077531462519437,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 65,
            "p90": 48,
            "p95": 38,
            "p99": 20
          }
        },
        {
          "provider": "Together",
          "tag": "together/spot",
          "tier": null,
          "rates": [
            1,
            0.1,
            5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "db03fbed-d6f3-4e25-bde4-8ae047fcab6c",
          "cacheHitRate": 0.9411207155514296,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 90,
            "p90": 60,
            "p95": 42,
            "p99": 13.91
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
          "cacheHitRate": 0.45460708936104327,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 46,
            "p90": 20,
            "p95": 12,
            "p99": 5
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
          "cacheHitRate": 0.520932451526964,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 44,
            "p90": 40.2,
            "p95": 35.2,
            "p99": 5.64
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            1.242,
            0.153,
            8.033
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "55900d51-3ed1-4f16-b2d6-c0a74c98d37b",
          "cacheHitRate": 0.8979439481338051,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 117,
            "p90": 89,
            "p95": 68,
            "p99": 21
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
          "cacheHitRate": 0.6597622868680296,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 26,
            "p90": 13,
            "p95": 8,
            "p99": 5
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            1.36,
            0.136,
            6.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "712e92eb-deda-4b89-9124-128af11f1f9b",
          "cacheHitRate": 0.715136546580095,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 56,
            "p90": 46.5,
            "p95": 36.75,
            "p99": 17.65
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4",
          "tier": null,
          "rates": [
            1.48,
            0.148,
            7.441
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ceab21e5-5131-48d2-8fd6-9edb3a069383",
          "cacheHitRate": 0.9393919988578141,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 74,
            "p90": 60,
            "p95": 52,
            "p99": 35
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/mxfp4/us",
          "tier": null,
          "rates": [
            1.48,
            0.148,
            7.441
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "bed5b2b6-f15f-42c3-ab5f-6c1d2a8e0aaf",
          "cacheHitRate": 0.9245410537930089,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 74.25,
            "p90": 61,
            "p95": 54,
            "p99": 36
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/fast",
          "tier": "priority",
          "rates": [
            1.5,
            0.15,
            8
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "061e7517-9eb1-41e9-a289-ad7c61bbd615",
          "cacheHitRate": 0.7534793102282459,
          "streamCancellation": false,
          "throughput": {
            "p50": 122.5,
            "p75": 84,
            "p90": 64,
            "p95": 50,
            "p99": 30.81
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
          "cacheHitRate": 0.9563937936893373,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 92,
            "p90": 67.8,
            "p95": 50.7,
            "p99": 34.82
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
          "cacheHitRate": 0.38569194234348664,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 69,
            "p90": 50,
            "p95": 38,
            "p99": 20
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
          "cacheHitRate": 0.8908695408013052,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 106,
            "p90": 80,
            "p95": 66,
            "p99": 40.85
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
          "cacheHitRate": 0.9260504925725961,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 56,
            "p90": 44,
            "p95": 38,
            "p99": 27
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
          "cacheHitRate": 0.887868798830605,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 130,
            "p90": 99,
            "p95": 79,
            "p99": 50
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
          "cacheHitRate": 0.9045766347434273,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 44,
            "p90": 36,
            "p95": 30,
            "p99": 9.94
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
          "cacheHitRate": 0.0512194101652374,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 46,
            "p90": 30,
            "p95": 22,
            "p99": 13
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
          "cacheHitRate": 0.9665540886466515,
          "streamCancellation": false,
          "throughput": {
            "p50": 122,
            "p75": 70,
            "p90": 20,
            "p95": 9,
            "p99": 3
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
          "cacheHitRate": 0.8102052786525136,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 123,
            "p90": 72,
            "p95": 46,
            "p99": 19.95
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
          "cacheHitRate": 0.9615440074521793,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 37,
            "p90": 26,
            "p95": 19,
            "p99": 8.1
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
          "cacheHitRate": 0.8397153950702219,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 23,
            "p90": 11,
            "p95": 6,
            "p99": 2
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
          "cacheHitRate": 0.8356750426121702,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 98,
            "p90": 67,
            "p95": 55.65,
            "p99": 31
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
          "cacheHitRate": 0.7980433954213055,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 117,
            "p90": 95,
            "p95": 76,
            "p99": 47.84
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
          "cacheHitRate": 0.9552254139578523,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 88.5,
            "p90": 72,
            "p95": 64,
            "p99": 40.46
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
          "cacheHitRate": 0.964810965585991,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 43,
            "p90": 32,
            "p95": 28,
            "p99": 19.76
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
          "cacheHitRate": 0.9375443871846835,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 35,
            "p90": 28,
            "p95": 23,
            "p99": 16
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/mxfp4",
          "tier": null,
          "rates": [
            2.049,
            0.204,
            10.246
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e22f144a-bc42-4bd9-a90d-98048c552b2b",
          "cacheHitRate": 0.957090143330426,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 134,
            "p90": 112,
            "p95": 96,
            "p99": 43.42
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
          "cacheHitRate": 0.955266203937792,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 76,
            "p90": 62,
            "p95": 53,
            "p99": 29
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
          "cacheHitRate": 0.7853493273358031,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 86,
            "p90": 72,
            "p95": 58.4,
            "p99": 40.04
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
          "cacheHitRate": 0.8217663705953001,
          "streamCancellation": true,
          "throughput": {
            "p50": 101.5,
            "p75": 61.25,
            "p90": 35.1,
            "p95": 23.05,
            "p99": 12.61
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
          "cacheHitRate": 0.861357459027916,
          "streamCancellation": false,
          "throughput": {
            "p50": 48,
            "p75": 35.5,
            "p90": 28,
            "p95": 19.35,
            "p99": 13.01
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
          "cacheHitRate": 0.38354003983147145,
          "streamCancellation": true,
          "throughput": {
            "p50": 104.5,
            "p75": 45.75,
            "p90": 23.1,
            "p95": 18,
            "p99": 14.22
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
          "cacheHitRate": 0.2439917532392614,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 48,
            "p90": 37.3,
            "p95": 31,
            "p99": 17.98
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
          "cacheHitRate": 0.9772788734686114,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 139,
            "p90": 109.8,
            "p95": 90.4,
            "p99": 50.68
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
          "cacheHitRate": 0.8700106455990174,
          "streamCancellation": false,
          "throughput": {
            "p50": 181,
            "p75": 153,
            "p90": 128,
            "p95": 103.9,
            "p99": 46.94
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
          "cacheHitRate": 0.8679893171241145,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 94,
            "p90": 67,
            "p95": 55.6,
            "p99": 45.16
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
          "cacheHitRate": 0.9392768578887807,
          "streamCancellation": false,
          "throughput": {
            "p50": 168,
            "p75": 142,
            "p90": 120.6,
            "p95": 108,
            "p99": 66.86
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 79.5,
            "p90": 52.2,
            "p95": 23,
            "p99": 14.68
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
          "cacheHitRate": 0.9667867828108583,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 87,
            "p90": 62,
            "p95": 50,
            "p99": 29
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-5-flash",
      "name": "Mistral 5 Flash",
      "rank": 7,
      "volume": "3.65T",
      "endpoints": [
        {
          "provider": "Mistral",
          "tag": "mistral/contributor",
          "tier": null,
          "rates": [
            0.168,
            0.02,
            0.48
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "fbb6b99a-d7a4-4d05-a7cb-33ececb7b61f",
          "cacheHitRate": 0.9530276466969866,
          "streamCancellation": false,
          "throughput": {
            "p50": 154,
            "p75": 122,
            "p90": 85.2,
            "p95": 63,
            "p99": 30.92
          }
        },
        {
          "provider": "Mistral",
          "tag": "mistral/zdr",
          "tier": null,
          "rates": [
            0.21,
            0.025,
            0.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1c20bfc7-3647-43ec-817a-0ad5ce5b2884",
          "cacheHitRate": 0.9220254282795018,
          "streamCancellation": false,
          "throughput": {
            "p50": 160,
            "p75": 126,
            "p90": 93,
            "p95": 72,
            "p99": 43
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 8,
      "volume": "2.84T",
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
          "endpointId": "ff554746-2f23-41b4-a264-94ee70f62cc3",
          "cacheHitRate": 0.8410762416138475,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 84,
            "p90": 59,
            "p95": 43,
            "p99": 23
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 9,
      "volume": "2.55T",
      "endpoints": [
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
          "cacheHitRate": 0.9148659738273843,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 82,
            "p90": 67,
            "p95": 59,
            "p99": 40.91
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
          "cacheHitRate": 0.9359562800611944,
          "streamCancellation": true,
          "throughput": {
            "p50": 215,
            "p75": 138.25,
            "p90": 72,
            "p95": 58.25,
            "p99": 35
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
          "cacheHitRate": 0.9270774217906932,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 96,
            "p90": 81,
            "p95": 68,
            "p99": 24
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
          "cacheHitRate": 0.5433941775583219,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 70,
            "p90": 49,
            "p95": 39.35,
            "p99": 17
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
          "cacheHitRate": 0.7789978860023676,
          "streamCancellation": true,
          "throughput": {
            "p50": 212,
            "p75": 111,
            "p90": 66,
            "p95": 53,
            "p99": 38.78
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3d61bda3-5251-4a1c-9605-3979447cbbc0",
          "cacheHitRate": 0.46962433647651597,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 60,
            "p90": 36,
            "p95": 25,
            "p99": 3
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
          "cacheHitRate": 0.8962329419101805,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 121,
            "p90": 85,
            "p95": 64,
            "p99": 38.92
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
          "cacheHitRate": 0.3848592577661678,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 54.5,
            "p90": 25.6,
            "p95": 19.1,
            "p99": 9.68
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
          "cacheHitRate": 0.6894842291814605,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 115,
            "p90": 81,
            "p95": 68,
            "p99": 48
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
          "cacheHitRate": 0.9210671870820935,
          "streamCancellation": false,
          "throughput": {
            "p50": 123,
            "p75": 89,
            "p90": 64,
            "p95": 51,
            "p99": 32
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
      "volume": "2.25T",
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4b3cff29-3fdb-48e6-802d-04ed4bf8e0ec",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 44,
            "p90": 33,
            "p95": 28,
            "p99": 22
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
          "cacheHitRate": 0.5023390113599554,
          "streamCancellation": false,
          "throughput": {
            "p50": 168,
            "p75": 119,
            "p90": 80,
            "p95": 58,
            "p99": 29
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
          "cacheHitRate": 0.7762541201258236,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 110,
            "p90": 84,
            "p95": 70,
            "p99": 51
          }
        },
        {
          "provider": "DekaLLM",
          "tag": "dekallm",
          "tier": null,
          "rates": [
            0.03,
            0.0015,
            0.18
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "dd9693a5-85e8-4374-84a9-987b97eb9e06",
          "cacheHitRate": 0.06479715443144717,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 47,
            "p90": 41,
            "p95": 37,
            "p99": 28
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
          "cacheHitRate": 0.8275445636374869,
          "streamCancellation": false,
          "throughput": {
            "p50": 240,
            "p75": 162,
            "p90": 123,
            "p95": 104,
            "p99": 62.91
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.04,
            0.002,
            0.24
          ],
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "65a7f7b5-ae28-4e72-8e59-19c8c1311e9a",
          "cacheHitRate": 0.023882785801264846,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 68,
            "p90": 42,
            "p95": 23,
            "p99": 10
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
          "cacheHitRate": 0.9005312647912624,
          "streamCancellation": false,
          "throughput": {
            "p50": 211,
            "p75": 147,
            "p90": 81,
            "p95": 54,
            "p99": 33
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
          "cacheHitRate": 0.8609743729179072,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 35,
            "p90": 28,
            "p95": 24,
            "p99": 15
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
          "cacheHitRate": 0.6522894697171783,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 121,
            "p90": 82,
            "p95": 66,
            "p99": 35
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
          "cacheHitRate": 0.11607802491557918,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 54,
            "p90": 49,
            "p95": 46,
            "p99": 40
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "3084e9b7-c975-46af-bcea-204dcbe70f03",
          "cacheHitRate": 0.6255230628750582,
          "streamCancellation": false,
          "throughput": {
            "p50": 67,
            "p75": 44,
            "p90": 34,
            "p95": 29,
            "p99": 18
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8/us",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "c467eb28-9ba0-4d2c-a486-60abe8d2b4ba",
          "cacheHitRate": 0.1800110884234155,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 48,
            "p90": 23,
            "p95": 16,
            "p99": 5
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
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "9044fd8f-2db9-4357-93d6-6dbdaf2eda9e",
          "cacheHitRate": 0.8158234030896373,
          "streamCancellation": true,
          "throughput": {
            "p50": 146,
            "p75": 102,
            "p90": 68,
            "p95": 52,
            "p99": 28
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
          "cacheHitRate": 0.8325026600265839,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 46,
            "p90": 33,
            "p95": 29,
            "p99": 23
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
          "cacheHitRate": 0.8298084934390808,
          "streamCancellation": false,
          "throughput": {
            "p50": 274,
            "p75": 204,
            "p90": 139,
            "p95": 110,
            "p99": 67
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
          "cacheHitRate": 0.693863288647694,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 26,
            "p90": 19,
            "p95": 17,
            "p99": 14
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
          "cacheHitRate": 0.1959964961790051,
          "streamCancellation": true,
          "throughput": {
            "p50": 50,
            "p75": 38,
            "p90": 30,
            "p95": 26,
            "p99": 18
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
          "cacheHitRate": 0.7589702333959878,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 47,
            "p90": 40,
            "p95": 36,
            "p99": 28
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
          "cacheHitRate": 0.7830900497880706,
          "streamCancellation": true,
          "throughput": {
            "p50": 61.5,
            "p75": 29.75,
            "p90": 23,
            "p95": 18.55,
            "p99": 14.42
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
          "cacheHitRate": 0.6757296755746187,
          "streamCancellation": false,
          "throughput": {
            "p50": 271,
            "p75": 174,
            "p90": 120.6,
            "p95": 91.3,
            "p99": 58.86
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "rank": 11,
      "volume": "1.77T",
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
          "cacheHitRate": 0.6504833013333385,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 65,
            "p90": 48,
            "p95": 40,
            "p99": 25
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
          "cacheHitRate": 0.6981203695332787,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 58,
            "p90": 40,
            "p95": 32,
            "p99": 21.91
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.084,
            0.0168,
            0.168
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "13515b01-fed6-4afb-a382-ca3b4d7d7b8b",
          "cacheHitRate": 0.5405406386612093,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 92,
            "p90": 61,
            "p95": 50,
            "p99": 35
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
          "cacheHitRate": 0.7445064806812114,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 101,
            "p90": 76,
            "p95": 62,
            "p99": 41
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "e0ed4c27-3f53-4928-bbee-2948494ec1f0",
          "cacheHitRate": 0.5105957349269294,
          "streamCancellation": false,
          "throughput": {
            "p50": 41,
            "p75": 31,
            "p90": 19,
            "p95": 17,
            "p99": 15.37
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
          "cacheHitRate": 0.6789459244291042,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 98,
            "p90": 74,
            "p95": 62,
            "p99": 43.91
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
          "cacheHitRate": 0.3166038646373224,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 64,
            "p90": 45,
            "p95": 35,
            "p99": 17.4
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
          "cacheHitRate": 0.7738366370554902,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 73,
            "p90": 55,
            "p95": 46.7,
            "p99": 29.96
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "rank": 12,
      "volume": "1.69T",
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
          "cacheHitRate": 0.8353153718048622,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 71,
            "p90": 61,
            "p95": 55,
            "p99": 41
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
          "cacheHitRate": 0.7539534119761024,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 94.75,
            "p90": 73.4,
            "p95": 61.4,
            "p99": 39.87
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
          "cacheHitRate": 0.8621278990286975,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 63,
            "p90": 55,
            "p95": 51,
            "p99": 37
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
          "cacheHitRate": 0.8449532733569415,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 54,
            "p90": 47,
            "p95": 44,
            "p99": 36
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/us",
          "tier": null,
          "rates": [
            0.352,
            0.093,
            2.058
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "1061ce74-29d3-48aa-9023-6cd65a1f4fef",
          "cacheHitRate": 0.7274149088445044,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 39,
            "p90": 28,
            "p95": 22.65,
            "p99": 11
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp4",
          "tier": null,
          "rates": [
            0.352,
            0.093,
            2.058
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "11786268-f727-4553-928a-5b0d8033b513",
          "cacheHitRate": 0.7288805680126823,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 43,
            "p90": 32,
            "p95": 25,
            "p99": 13.91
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
          "cacheHitRate": 0.8132512841604732,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 46,
            "p90": 34,
            "p95": 28,
            "p99": 14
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
          "cacheHitRate": 0.7398164419786021,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 51,
            "p90": 43,
            "p95": 39,
            "p99": 30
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
          "cacheHitRate": 0.8366130536284495,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 93,
            "p90": 80,
            "p95": 70,
            "p99": 42.91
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
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "8e3f9342-ac3d-4b19-91d5-054c580ee622",
          "cacheHitRate": 0.5117733901499512,
          "streamCancellation": false,
          "throughput": {
            "p50": 65.5,
            "p75": 41,
            "p90": 26,
            "p95": 21,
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
          "cacheHitRate": 0.8993071504604935,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 110,
            "p90": 81,
            "p95": 68,
            "p99": 46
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
          "cacheHitRate": 0.9059912618617086,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 52.5,
            "p90": 44,
            "p95": 34,
            "p99": 18.7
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
          "cacheHitRate": 0.9018275026037164,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 88,
            "p90": 71,
            "p95": 58.2,
            "p99": 38.84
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
          "cacheHitRate": 0.7688328037877805,
          "streamCancellation": false,
          "throughput": {
            "p50": 76,
            "p75": 67,
            "p90": 50,
            "p95": 28,
            "p99": 21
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
          "cacheHitRate": 0.7969938613497577,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 76,
            "p90": 65,
            "p95": 57,
            "p99": 32.04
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
          "cacheHitRate": 0.700818104218634,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 27,
            "p90": 24,
            "p95": 23,
            "p99": 18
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
          "cacheHitRate": 0.8181168487485803,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 54,
            "p90": 48,
            "p95": 45,
            "p99": 41
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.75,
            0.06,
            1.2
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "a243c90a-4976-4c24-81cb-0370f9232eb3",
          "cacheHitRate": 0.8227073882892317,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 61,
            "p90": 55,
            "p95": 51,
            "p99": 45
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
          "cacheHitRate": 0.7350688516252774,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 52,
            "p90": 42,
            "p95": 33,
            "p99": 21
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
          "cacheHitRate": 0.8334439549623851,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 98,
            "p90": 87,
            "p95": 76,
            "p99": 50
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
          "cacheHitRate": 0.8725937363549724,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 62,
            "p90": 51,
            "p95": 44,
            "p99": 29.3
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
          "cacheHitRate": 0.6975857274335772,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 90,
            "p90": 74,
            "p95": 66,
            "p99": 46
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
          "cacheHitRate": 0.3347757605902346,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 88,
            "p90": 65,
            "p95": 53,
            "p99": 32.91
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
          "cacheHitRate": 0.7264456133373745,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 101,
            "p90": 88,
            "p95": 79.35,
            "p99": 49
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
          "cacheHitRate": 0.6950683337064911,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 59,
            "p90": 49.3,
            "p95": 40.65,
            "p99": 30.13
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
          "cacheHitRate": 0.4765868111183287,
          "streamCancellation": false,
          "throughput": {
            "p50": 76,
            "p75": 66,
            "p90": 52.2,
            "p95": 33.15,
            "p99": 11.62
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
          "cacheHitRate": 0.9690685003643709,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 42,
            "p90": 30,
            "p95": 25,
            "p99": 13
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
          "cacheHitRate": 0.7598318979315148,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 91,
            "p90": 82,
            "p95": 77,
            "p99": 66.78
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
          "cacheHitRate": 0.6966915977725106,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 50,
            "p90": 42,
            "p95": 35.8,
            "p99": 29.8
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
          "cacheHitRate": 0.4569737923336227,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 70.5,
            "p90": 60.8,
            "p95": 43.35,
            "p99": 21.77
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4/us",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5e1c1e2e-7a35-4a5a-b406-0a68a100a4b8",
          "cacheHitRate": 0.9408403653173799,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 82,
            "p90": 47,
            "p95": 35,
            "p99": 20.11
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
          "cacheHitRate": 0.4051205675070998,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 125,
            "p90": 99,
            "p95": 83,
            "p99": 43.69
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
          "cacheHitRate": 0.6417112599935524,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 92,
            "p90": 81,
            "p95": 76.45,
            "p99": 68.29
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            1.4,
            0.14,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "98b6133d-ac3d-4d5c-856f-593d9d5fbaa0",
          "cacheHitRate": 0.430487923675561,
          "streamCancellation": true,
          "throughput": {
            "p50": 76.5,
            "p75": 48,
            "p90": 32,
            "p95": 28.9,
            "p99": 21.07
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
          "cacheHitRate": 0.7545811518324608,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 81,
            "p90": 68.4,
            "p95": 65.1,
            "p99": 60.96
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
          "cacheHitRate": 0.5046828560800478,
          "streamCancellation": true,
          "throughput": {
            "p50": 123,
            "p75": 106,
            "p90": 92,
            "p95": 83.65,
            "p99": 67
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
          "cacheHitRate": 0.9289171771502235,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 51,
            "p90": 36,
            "p95": 30,
            "p99": 19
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
          "cacheHitRate": 0.49136673639442946,
          "streamCancellation": false,
          "throughput": {
            "p50": 121,
            "p75": 107,
            "p90": 86,
            "p95": 68,
            "p99": 29.63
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
          "cacheHitRate": 0.4298588559600679,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 94.5,
            "p90": 81.8,
            "p95": 76,
            "p99": 62.56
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
          "cacheHitRate": 0.8884172713823915,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 71,
            "p90": 44.8,
            "p95": 37.95,
            "p99": 22.37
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
          "cacheHitRate": 0.7501637402426302,
          "streamCancellation": false,
          "throughput": {
            "p50": 61,
            "p75": 37,
            "p90": 30,
            "p95": 27,
            "p99": 23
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
          "cacheHitRate": 0.7982053988966952,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 134,
            "p90": 116,
            "p95": 107.8,
            "p99": 93.28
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
          "cacheHitRate": 0.8210915861396497,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 60.75,
            "p90": 44.3,
            "p95": 33.3,
            "p99": 29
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
          "endpointId": "a8f798b5-02d2-4271-81cf-d44b073aeab0",
          "cacheHitRate": 0.641631768119533,
          "streamCancellation": true,
          "throughput": {
            "p50": 227,
            "p75": 199,
            "p90": 178,
            "p95": 153.8,
            "p99": 75.92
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
          "endpointId": "1d1b0387-30bf-4b5a-a438-c232ebfc6b2c",
          "cacheHitRate": 0.6108200224256749,
          "streamCancellation": true,
          "throughput": {
            "p50": 232,
            "p75": 182,
            "p90": 137,
            "p95": 115.6,
            "p99": 51.3
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-5-nano",
      "name": "Mistral 5 Nano",
      "rank": 13,
      "volume": "1.46T",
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
          "endpointId": "f2be07e3-bce1-4620-a250-dc6ca72ec32e",
          "cacheHitRate": 0.797798920935784,
          "streamCancellation": false,
          "throughput": {
            "p50": 228,
            "p75": 126,
            "p90": 92,
            "p95": 76.5,
            "p99": 45.6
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
          "endpointId": "fe4fdb39-c8d2-43dd-be19-d8b2070f51db",
          "cacheHitRate": 0.972786570493473,
          "streamCancellation": false,
          "throughput": {
            "p50": 190,
            "p75": 124,
            "p90": 78,
            "p95": 58,
            "p99": 35
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 14,
      "volume": "1.34T",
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
          "cacheHitRate": 0.8062056578082302,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 96,
            "p90": 79,
            "p95": 68,
            "p99": 49.91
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "b8dd64fa-0427-4e72-9a66-3c348e4acc75",
          "cacheHitRate": 0.5086572206765585,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 62,
            "p90": 41,
            "p95": 33,
            "p99": 20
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
          "cacheHitRate": 0.7072444344577347,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 103,
            "p90": 81,
            "p95": 70,
            "p99": 47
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
          "cacheHitRate": 0.6292640496112092,
          "streamCancellation": true,
          "throughput": {
            "p50": 145,
            "p75": 107,
            "p90": 81,
            "p95": 65,
            "p99": 41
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
          "cacheHitRate": 0.7545387993810581,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 114,
            "p90": 83,
            "p95": 63,
            "p99": 26
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.088,
            0.0028,
            0.264
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "d880a270-04ff-479c-b312-6246c0f985b0",
          "cacheHitRate": 0.8726339791776184,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 60,
            "p90": 42,
            "p95": 31,
            "p99": 22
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
          "cacheHitRate": 0.7171919958999986,
          "streamCancellation": false,
          "throughput": {
            "p50": 103,
            "p75": 79,
            "p90": 55,
            "p95": 40,
            "p99": 23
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
          "cacheHitRate": 0.6713166262697952,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 100,
            "p90": 73,
            "p95": 62,
            "p99": 42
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
          "cacheHitRate": 0.7095241280316148,
          "streamCancellation": true,
          "throughput": {
            "p50": 300,
            "p75": 230,
            "p90": 176,
            "p95": 147,
            "p99": 100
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
          "cacheHitRate": 0.6451989452836923,
          "streamCancellation": true,
          "throughput": {
            "p50": 317,
            "p75": 253,
            "p90": 205.2,
            "p95": 175,
            "p99": 117.64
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
          "cacheHitRate": 0.6089643925141685,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 121,
            "p90": 92,
            "p95": 77,
            "p99": 52.59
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
          "cacheHitRate": 0.7178890625192081,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 123,
            "p90": 88,
            "p95": 71,
            "p99": 47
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
          "cacheHitRate": 0.42387630427823714,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 82,
            "p90": 69,
            "p95": 61,
            "p99": 45.37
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
          "cacheHitRate": 0.8602344218508942,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 121,
            "p90": 97,
            "p95": 78,
            "p99": 47.71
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
          "cacheHitRate": 0.25811411647283344,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 49,
            "p90": 42,
            "p95": 36,
            "p99": 25.46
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
          "cacheHitRate": 0.3061248804019817,
          "streamCancellation": true,
          "throughput": {
            "p50": 57.5,
            "p75": 49,
            "p90": 42,
            "p95": 35.75,
            "p99": 25.7
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.176,
            0.0176,
            0.528
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "f098dac5-389b-4ba6-baa1-327d1c2f73a6",
          "cacheHitRate": 0.9318645429547173,
          "streamCancellation": false,
          "throughput": {
            "p50": 91,
            "p75": 64,
            "p90": 45,
            "p95": 33,
            "p99": 20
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
            0.187,
            0.0187,
            0.561
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "7c625951-5a90-46e0-a2ba-c14b9fda1bed",
          "cacheHitRate": 0.7675045737671979,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 55.5,
            "p90": 39.6,
            "p95": 35.3,
            "p99": 30.32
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "e48f3cc5-cecd-4095-99e2-297f51f36d7b",
          "cacheHitRate": 0.5391227520859931,
          "streamCancellation": false,
          "throughput": {
            "p50": 23,
            "p75": 21,
            "p90": 19,
            "p95": 18,
            "p99": 14
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 15,
      "volume": "1.24T",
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
          "cacheHitRate": 0.9007241149530912,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 74,
            "p90": 44,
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
          "cacheHitRate": 0.8012913288200254,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 66,
            "p90": 47,
            "p95": 37,
            "p99": 18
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
          "cacheHitRate": 0.9197356162731432,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 28,
            "p90": 21,
            "p95": 19,
            "p99": 13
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
          "cacheHitRate": 0.5398144814570881,
          "streamCancellation": true,
          "throughput": {
            "p50": 98.5,
            "p75": 65,
            "p90": 50.3,
            "p95": 45.3,
            "p99": 31.27
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.4",
      "name": "GLM 5.4",
      "rank": 16,
      "volume": "846B",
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
          "cacheHitRate": 0.8408441186636116,
          "streamCancellation": false,
          "throughput": {
            "p50": 159,
            "p75": 134,
            "p90": 104,
            "p95": 86,
            "p99": 49.91
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/nvfp4",
          "tier": null,
          "rates": [
            0.89,
            0.165,
            2
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "1b090964-8d59-49ef-b067-a7596f4e81e1",
          "cacheHitRate": 0.8754454966000256,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 59.25,
            "p90": 47,
            "p95": 41.25,
            "p99": 34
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
          "cacheHitRate": 0.752116991621234,
          "streamCancellation": true,
          "throughput": {
            "p50": 97,
            "p75": 77.25,
            "p90": 57.1,
            "p95": 41.05,
            "p99": 19.06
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
          "cacheHitRate": 0.8172891464013928,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 61,
            "p90": 40,
            "p95": 33.4,
            "p99": 25.08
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
          "cacheHitRate": 0.9314096198809934,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 87.5,
            "p90": 65,
            "p95": 52,
            "p99": 23.46
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/nvfp4",
          "tier": null,
          "rates": [
            1.12,
            0.18,
            0.9
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "6ccf0d6c-559f-4813-aba5-0fbd46b73809",
          "cacheHitRate": 0.884430882691802,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 119,
            "p90": 92,
            "p95": 73,
            "p99": 41.23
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
          "cacheHitRate": 0.849075377082121,
          "streamCancellation": false,
          "throughput": {
            "p50": 166,
            "p75": 136,
            "p90": 88.8,
            "p95": 59.4,
            "p99": 49.68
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
          "cacheHitRate": 0.9415964386913216,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 60,
            "p90": 45,
            "p95": 37,
            "p99": 24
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
          "cacheHitRate": 0.9109841584540617,
          "streamCancellation": true,
          "throughput": {
            "p50": 185,
            "p75": 141,
            "p90": 96,
            "p95": 71.9,
            "p99": 36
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
          "cacheHitRate": 0.7783592453296972,
          "streamCancellation": true,
          "throughput": {
            "p50": 201.5,
            "p75": 155.75,
            "p90": 103,
            "p95": 77,
            "p99": 47.71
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
          "cacheHitRate": 0.9031315819572119,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 59,
            "p90": 43.1,
            "p95": 37.05,
            "p99": 27.64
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
          "cacheHitRate": 0.9693275509029615,
          "streamCancellation": true,
          "throughput": {
            "p50": 102.5,
            "p75": 46.5,
            "p90": 24.5,
            "p95": 18.5,
            "p99": 12.25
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
          "cacheHitRate": 0.9720922920075104,
          "streamCancellation": false,
          "throughput": {
            "p50": 155,
            "p75": 115,
            "p90": 79.2,
            "p95": 55,
            "p99": 25.24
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
          "cacheHitRate": 0.9132688665119104,
          "streamCancellation": false,
          "throughput": {
            "p50": 193,
            "p75": 138,
            "p90": 80,
            "p95": 51,
            "p99": 19.72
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
          "cacheHitRate": 0.9551318743583861,
          "streamCancellation": false,
          "throughput": {
            "p50": 204,
            "p75": 125,
            "p90": 79,
            "p95": 51,
            "p99": 17
          }
        },
        {
          "provider": "Chutes",
          "tag": "chutes/fp4",
          "tier": null,
          "rates": [
            1.4,
            0.25998,
            4.4
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "52568869-4477-44b9-a00f-4a5dbffbcb79",
          "cacheHitRate": 0.7327483341052865,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 44,
            "p90": 32,
            "p95": 23,
            "p99": 10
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
          "cacheHitRate": 0.4721925131184627,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 115.5,
            "p90": 94.7,
            "p95": 87.5,
            "p99": 50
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
          "cacheHitRate": 0.9276731988146973,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 99,
            "p90": 69,
            "p95": 48,
            "p99": 16.54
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
          "cacheHitRate": 0.33419550361734224,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 89,
            "p90": 85,
            "p95": 64.75,
            "p99": 34.1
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
          "status": -2,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "e539e830-21ea-40f5-a70b-5e91710fd562",
          "cacheHitRate": 0.38032665837986884,
          "streamCancellation": false,
          "throughput": {
            "p50": 9,
            "p75": 6,
            "p90": 4,
            "p95": 3,
            "p99": 2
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
          "cacheHitRate": 0.8707290774868995,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 112,
            "p90": 75,
            "p95": 49,
            "p99": 25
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
          "cacheHitRate": 0.9229814580751597,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 86,
            "p90": 72.8,
            "p95": 65.4,
            "p99": 36.44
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
          "cacheHitRate": 0.6275330792990418,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 63,
            "p90": 55,
            "p95": 49,
            "p99": 34.67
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
          "cacheHitRate": 0.9045528114273003,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 54,
            "p90": 37,
            "p95": 30,
            "p99": 21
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
          "cacheHitRate": 0.9632467289827403,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 60.5,
            "p90": 32,
            "p95": 27.9,
            "p99": 22.32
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
          "cacheHitRate": 0.8873547164433734,
          "streamCancellation": true,
          "throughput": {
            "p50": 203,
            "p75": 150,
            "p90": 104,
            "p95": 76,
            "p99": 24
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
          "cacheHitRate": 0.9630300782889165,
          "streamCancellation": false,
          "throughput": {
            "p50": 61,
            "p75": 49,
            "p90": 36,
            "p95": 30,
            "p99": 21
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 17,
      "volume": "759B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.079,
            0.039,
            0.132
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ea26af86-c836-47ea-a693-ec01e27aa096",
          "cacheHitRate": 0.32265305297145674,
          "streamCancellation": false,
          "throughput": {
            "p50": 81,
            "p75": 72,
            "p90": 64,
            "p95": 58,
            "p99": 36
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
          "cacheHitRate": 0.3277291400012466,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 63,
            "p90": 43,
            "p95": 32,
            "p99": 18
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
          "cacheHitRate": 0.188412657244574,
          "streamCancellation": false,
          "throughput": {
            "p50": 173,
            "p75": 122.75,
            "p90": 81.1,
            "p95": 58,
            "p99": 18.91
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
          "cacheHitRate": 0.4147135796904057,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 69,
            "p90": 62,
            "p95": 55,
            "p99": 39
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
          "cacheHitRate": 0.026144192752523686,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 22,
            "p90": 18,
            "p95": 15,
            "p99": 10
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
          "cacheHitRate": 0.4422197570090602,
          "streamCancellation": false,
          "throughput": {
            "p50": 186,
            "p75": 137,
            "p90": 98,
            "p95": 82,
            "p99": 58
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
          "cacheHitRate": 0.23942341492378866,
          "streamCancellation": false,
          "throughput": {
            "p50": 128,
            "p75": 100,
            "p90": 73,
            "p95": 59,
            "p99": 31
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
          "cacheHitRate": 0.4218585293620056,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 128,
            "p90": 98,
            "p95": 80,
            "p99": 44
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
          "cacheHitRate": 0.403080781340232,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 45,
            "p90": 36,
            "p95": 32,
            "p99": 24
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
          "cacheHitRate": 0.7893682206905885,
          "streamCancellation": false,
          "throughput": {
            "p50": 145,
            "p75": 129,
            "p90": 109,
            "p95": 97,
            "p99": 65.91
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
          "cacheHitRate": 0.3196804414421855,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 64,
            "p90": 48,
            "p95": 35.25,
            "p99": 16.45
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
          "cacheHitRate": 0.13560244845058633,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 117,
            "p90": 86,
            "p95": 70,
            "p99": 42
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
          "cacheHitRate": 0.3315229671862157,
          "streamCancellation": true,
          "throughput": {
            "p50": 46,
            "p75": 25,
            "p90": 17,
            "p95": 13,
            "p99": 8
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
            "p50": 43,
            "p75": 27,
            "p90": 10,
            "p95": 8,
            "p99": 6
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
          "cacheHitRate": 0.18851056327072466,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 45,
            "p90": 40,
            "p95": 36,
            "p99": 24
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
            "p50": 51,
            "p75": 27.5,
            "p90": 15.8,
            "p95": 9,
            "p99": 4.38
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
          "cacheHitRate": 0.4753952223639025,
          "streamCancellation": false,
          "throughput": {
            "p50": 209,
            "p75": 147,
            "p90": 106,
            "p95": 78,
            "p99": 32.91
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
            "p50": 45,
            "p75": 29,
            "p90": 15,
            "p95": 8,
            "p99": 5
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
          "cacheHitRate": 0.27791154767667126,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 122,
            "p90": 84.2,
            "p95": 68,
            "p99": 46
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ad20736d-3f92-4cff-8034-294555a8f6a6",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 30,
            "p75": 13,
            "p90": 9,
            "p95": 7,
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
          "cacheHitRate": 0.007365933207325732,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 21.75,
            "p90": 7,
            "p95": 6,
            "p99": 4
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 18,
      "volume": "684B",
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
          "cacheHitRate": 0.9363391386033547,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 110,
            "p90": 56,
            "p95": 29,
            "p99": 17.16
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
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "b5b076de-19fd-4e5c-adc2-2420a425969e",
          "cacheHitRate": 0.9826350819760984,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 15,
            "p90": 11,
            "p95": 8,
            "p99": 6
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
          "cacheHitRate": 0.9115068460739475,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 43,
            "p90": 30,
            "p95": 18.5,
            "p99": 12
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
          "cacheHitRate": 0.8814623182611295,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 113.75,
            "p90": 60.4,
            "p95": 48.35,
            "p99": 39.34
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 19,
      "volume": "655B",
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
          "cacheHitRate": 0.8750768214083396,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 95,
            "p90": 74,
            "p95": 63,
            "p99": 47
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
          "cacheHitRate": 0.693716436702535,
          "streamCancellation": true,
          "throughput": {
            "p50": 281.5,
            "p75": 191.25,
            "p90": 147.7,
            "p95": 132.85,
            "p99": 112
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
          "cacheHitRate": 0.8913850054293345,
          "streamCancellation": true,
          "throughput": {
            "p50": 356,
            "p75": 242,
            "p90": 152.6,
            "p95": 115.8,
            "p99": 90.12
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
          "cacheHitRate": 0.729695239433057,
          "streamCancellation": true,
          "throughput": {
            "p50": 322,
            "p75": 259,
            "p90": 164,
            "p95": 123,
            "p99": 57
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
          "cacheHitRate": 0.9243332406921075,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 83,
            "p90": 64,
            "p95": 54,
            "p99": 40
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
          "cacheHitRate": 0.9591322050465272,
          "streamCancellation": true,
          "throughput": {
            "p50": 162.5,
            "p75": 26,
            "p90": 15,
            "p95": 11.65,
            "p99": 7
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
          "cacheHitRate": 0.2752702233301322,
          "streamCancellation": false,
          "throughput": {
            "p50": 262,
            "p75": 169,
            "p90": 121,
            "p95": 96,
            "p99": 62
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
          "cacheHitRate": 0.9783787309922191,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 65,
            "p90": 43,
            "p95": 36,
            "p99": 22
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
          "cacheHitRate": 0.9078784742820595,
          "streamCancellation": false,
          "throughput": {
            "p50": 133,
            "p75": 84,
            "p90": 63.6,
            "p95": 49.8,
            "p99": 40.96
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
          "cacheHitRate": 0.8730742020331821,
          "streamCancellation": true,
          "throughput": {
            "p50": 269.5,
            "p75": 217.25,
            "p90": 130,
            "p95": 97.25,
            "p99": 63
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
          "cacheHitRate": 0.8641596888987,
          "streamCancellation": true,
          "throughput": {
            "p50": 304,
            "p75": 217,
            "p90": 157,
            "p95": 128,
            "p99": 85.7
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
          "cacheHitRate": 0.9090836901911065,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 83,
            "p90": 76,
            "p95": 64,
            "p99": 52.48
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 20,
      "volume": "634B",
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
          "cacheHitRate": 0.8010947474892199,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 61,
            "p90": 49,
            "p95": 42,
            "p99": 27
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
          "cacheHitRate": 0.7194324084558786,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 49,
            "p90": 36,
            "p95": 27,
            "p99": 11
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
          "cacheHitRate": 0.874408731266349,
          "streamCancellation": false,
          "throughput": {
            "p50": 38,
            "p75": 31,
            "p90": 27,
            "p95": 25,
            "p99": 19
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
          "cacheHitRate": 0.8723507335476236,
          "streamCancellation": false,
          "throughput": {
            "p50": 97,
            "p75": 67,
            "p90": 46,
            "p95": 37,
            "p99": 13.89
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 21,
      "volume": "617B",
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
          "cacheHitRate": 0.7462023693906706,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 74,
            "p90": 56,
            "p95": 45,
            "p99": 29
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
          "cacheHitRate": 0.7495925891892911,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 74,
            "p90": 55,
            "p95": 44,
            "p99": 28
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
          "cacheHitRate": 0.630742953415594,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 41,
            "p90": 28,
            "p95": 23,
            "p99": 11.01
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.55552,
            0.103168,
            1.74592
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "d3402db2-8df2-4611-8495-9c1c08ebc154",
          "cacheHitRate": 0.8699831042837765,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 45,
            "p90": 38,
            "p95": 32,
            "p99": 22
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
          "cacheHitRate": 0.6000810003166461,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 52,
            "p90": 34,
            "p95": 26,
            "p99": 16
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
          "cacheHitRate": 0.5440230475877067,
          "streamCancellation": true,
          "throughput": {
            "p50": 175.5,
            "p75": 119,
            "p90": 67,
            "p95": 57,
            "p99": 38.91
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
          "cacheHitRate": 0.8578222797072829,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 61,
            "p90": 53,
            "p95": 47,
            "p99": 35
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
          "cacheHitRate": 0.7855406135893285,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 78.75,
            "p90": 68.1,
            "p95": 55.2,
            "p99": 37.13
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
          "cacheHitRate": 0.7943091459693448,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 58,
            "p90": 45,
            "p95": 38,
            "p99": 22.08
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
          "cacheHitRate": 0.529472431585698,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 52,
            "p90": 33,
            "p95": 24,
            "p99": 14.06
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
          "cacheHitRate": 0.5789496384031586,
          "streamCancellation": false,
          "throughput": {
            "p50": 84.5,
            "p75": 65.75,
            "p90": 43.7,
            "p95": 37.7,
            "p99": 31.01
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
          "cacheHitRate": 0.2349682998647107,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 62,
            "p90": 43,
            "p95": 36.75,
            "p99": 26.95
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
          "cacheHitRate": 0.5941021010858122,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 100.25,
            "p90": 84,
            "p95": 74.25,
            "p99": 54.25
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
          "cacheHitRate": 0.7165548355241534,
          "streamCancellation": true,
          "throughput": {
            "p50": 163,
            "p75": 109,
            "p90": 54,
            "p95": 35.9,
            "p99": 18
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
          "cacheHitRate": 0.8215593135390128,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 86,
            "p90": 64,
            "p95": 50,
            "p99": 33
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
          "cacheHitRate": 0.345194814178728,
          "streamCancellation": true,
          "throughput": {
            "p50": 179.5,
            "p75": 129,
            "p90": 95,
            "p95": 79,
            "p99": 52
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
          "cacheHitRate": 0.8840769668223458,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 58,
            "p90": 45,
            "p95": 39,
            "p99": 24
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
          "cacheHitRate": 0.6729736768616706,
          "streamCancellation": true,
          "throughput": {
            "p50": 230,
            "p75": 197,
            "p90": 155,
            "p95": 131,
            "p99": 93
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
          "cacheHitRate": 0.6680911842752955,
          "streamCancellation": true,
          "throughput": {
            "p50": 259,
            "p75": 176,
            "p90": 117,
            "p95": 92.6,
            "p99": 56.12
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
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 87,
            "p75": 69.5,
            "p90": 49,
            "p95": 41,
            "p99": 26
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 22,
      "volume": "605B",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.57948,
            0.018438,
            1.73844
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "a040a5d7-5f1a-416e-bc79-f4b86d692ba5",
          "cacheHitRate": 0.6175412572497243,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 43,
            "p90": 34,
            "p95": 30,
            "p99": 24
          }
        },
        {
          "provider": "Alibaba",
          "tag": "alibaba",
          "tier": null,
          "rates": [
            0.5808,
            0.05808,
            1.7424
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "e719d276-b080-47ee-ae4f-63ed656a0b7a",
          "cacheHitRate": 0.8021610611556211,
          "streamCancellation": false,
          "throughput": {
            "p50": 57,
            "p75": 47,
            "p90": 33,
            "p95": 26.3,
            "p99": 12.66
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
          "provider": "Alibaba",
          "tag": "alibaba/us-east-1",
          "tier": null,
          "rates": [
            0.66,
            0.066,
            1.98
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "11516d7f-b9d3-4852-bd07-c509e86d84d5",
          "cacheHitRate": 0.8865273309804456,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 46,
            "p90": 36,
            "p95": 33,
            "p99": 22.84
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
          "provider": "DeepSeek",
          "tag": "deepseek",
          "tier": null,
          "rates": [
            0.66,
            0.022,
            1.98
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "3b1b0465-08e5-4144-9b29-24eb9e7d572d",
          "cacheHitRate": 0.7796121014528266,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 48,
            "p90": 34,
            "p95": 30,
            "p99": 25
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
          "cacheHitRate": 0.8515497470551153,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 94.5,
            "p90": 75,
            "p95": 65,
            "p99": 41.82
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
          "cacheHitRate": 0.8038057621896854,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 88,
            "p90": 71,
            "p95": 61,
            "p99": 39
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
          "cacheHitRate": 0.47814820299709354,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 44,
            "p90": 32,
            "p95": 25,
            "p99": 14.96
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
          "cacheHitRate": 0.6567391270043912,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 54,
            "p90": 47,
            "p95": 40.2,
            "p99": 31
          }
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
          "cacheHitRate": 0.7896326331077415,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 75,
            "p90": 55,
            "p95": 47,
            "p99": 28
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
          "cacheHitRate": 0.30206527491877333,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 45,
            "p90": 31.7,
            "p95": 28.4,
            "p99": 22.54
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
          "cacheHitRate": 0.9134626300400592,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 103,
            "p90": 78,
            "p95": 62,
            "p99": 29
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
          "cacheHitRate": 0.5726354898064006,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 92,
            "p90": 65,
            "p95": 53,
            "p99": 29.56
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
          "cacheHitRate": 0.7716819304574786,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 41,
            "p90": 33,
            "p95": 26,
            "p99": 17.5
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
          "cacheHitRate": 0.9171203666183767,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 74,
            "p90": 54,
            "p95": 36.1,
            "p99": 16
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
          "cacheHitRate": 0.7136173586600354,
          "streamCancellation": false,
          "throughput": {
            "p50": 61,
            "p75": 48,
            "p90": 37,
            "p95": 31,
            "p99": 18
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
          "endpointId": "86d7e4e1-4a9d-4531-be99-f984331abab8",
          "cacheHitRate": 0.6259211253238282,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 46.25,
            "p90": 33.7,
            "p95": 26,
            "p99": 12.51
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
          "cacheHitRate": 0.4758419861339006,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 69,
            "p90": 59,
            "p95": 52,
            "p99": 33.08
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3:free",
      "name": "GLM 5.3 (free)",
      "rank": 23,
      "volume": "553B",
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
          "cacheHitRate": 0.6891174429275774,
          "streamCancellation": false,
          "throughput": {
            "p50": 31,
            "p75": 16,
            "p90": 9,
            "p95": 6,
            "p99": 4
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 24,
      "volume": "552B",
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
          "cacheHitRate": 0.2759857726736569,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 68,
            "p90": 56,
            "p95": 50,
            "p99": 36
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
          "cacheHitRate": 0.4438675956613303,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 66,
            "p90": 47,
            "p95": 39,
            "p99": 28
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.044,
            0.022,
            0.157
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "484aa713-3b4b-456a-8586-e666d97114aa",
          "cacheHitRate": 0.028750057753333128,
          "streamCancellation": false,
          "throughput": {
            "p50": 108,
            "p75": 62,
            "p90": 32,
            "p95": 22,
            "p99": 11
          }
        },
        {
          "provider": "NextBit",
          "tag": "nextbit/fp4",
          "tier": null,
          "rates": [
            0.05625,
            0.028125,
            0.16875
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e22ce918-7adb-4e4f-b2e2-c6c5b3066b69",
          "cacheHitRate": 0.39092297605928344,
          "streamCancellation": false,
          "throughput": {
            "p50": 134,
            "p75": 109,
            "p90": 90,
            "p95": 79,
            "p99": 57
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
          "cacheHitRate": 0.35743837476570645,
          "streamCancellation": true,
          "throughput": {
            "p50": 171,
            "p75": 134,
            "p90": 112,
            "p95": 99,
            "p99": 71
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
          "cacheHitRate": 0.6357940005511112,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 76.25,
            "p90": 63,
            "p95": 56,
            "p99": 40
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
          "cacheHitRate": 0.23718531764001616,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 86,
            "p90": 73,
            "p95": 64.5,
            "p99": 50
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
            "p50": 70,
            "p75": 58,
            "p90": 46,
            "p95": 41,
            "p99": 31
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
          "cacheHitRate": 0.2897258145490847,
          "streamCancellation": false,
          "throughput": {
            "p50": 183,
            "p75": 147,
            "p90": 125,
            "p95": 113,
            "p99": 83.91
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
          "cacheHitRate": 0.33550151004551443,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 139,
            "p90": 114,
            "p95": 101,
            "p99": 65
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
            "p50": 67,
            "p75": 56,
            "p90": 47,
            "p95": 41,
            "p99": 28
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
          "cacheHitRate": 0.21777933561660848,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 88,
            "p90": 69,
            "p95": 57.5,
            "p99": 45.4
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
          "cacheHitRate": 0.3785069953529982,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 78,
            "p90": 67,
            "p95": 60,
            "p99": 42.35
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
          "cacheHitRate": 0.1702956561277101,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 81.5,
            "p90": 50.8,
            "p95": 45.45,
            "p99": 43.07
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
          "cacheHitRate": 0.3804535996078389,
          "streamCancellation": false,
          "throughput": {
            "p50": 32,
            "p75": 26,
            "p90": 21,
            "p95": 17,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
      "name": "Nemotron 3 Ultra (free)",
      "rank": 25,
      "volume": "522B",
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
          "cacheHitRate": 0.8361903365120089,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 39.75,
            "p90": 28,
            "p95": 21,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 26,
      "volume": "520B",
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
          "cacheHitRate": 0.7999794708383695,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 53,
            "p90": 36,
            "p95": 26,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 27,
      "volume": "438B",
      "endpoints": [
        {
          "provider": "Baidu",
          "tag": "baidu/fp8",
          "tier": null,
          "rates": [
            0.845,
            0.07,
            1.69
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "48f7c1a9-3b0c-4f31-a55b-4650d37e35f3",
          "cacheHitRate": 0.7503513859481022,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 49,
            "p90": 43,
            "p95": 38,
            "p99": 30
          }
        },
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
          "cacheHitRate": 0.5997888079216724,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 42,
            "p90": 32,
            "p95": 27.25,
            "p99": 23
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
          "cacheHitRate": 0.8267954458715561,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 45,
            "p90": 35,
            "p95": 30,
            "p99": 20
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
          "cacheHitRate": 0.9257895996041219,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 108,
            "p90": 79,
            "p95": 60,
            "p99": 33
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
          "cacheHitRate": 0.8593422284002611,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 54,
            "p90": 41,
            "p95": 34,
            "p99": 23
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
          "cacheHitRate": 0.5268347107139656,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 32,
            "p90": 26,
            "p95": 22.15,
            "p99": 18.49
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
          "cacheHitRate": 0.8767243787431039,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 63,
            "p90": 45,
            "p95": 38,
            "p99": 27.67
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
          "cacheHitRate": 0.4350259790042159,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 103,
            "p90": 84.3,
            "p95": 64.3,
            "p99": 17.58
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
          "cacheHitRate": 0.8388870410469796,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 54.75,
            "p90": 45.5,
            "p95": 40.75,
            "p99": 34.25
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 28,
      "volume": "435B",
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
          "cacheHitRate": 0.5523533349272232,
          "streamCancellation": false,
          "throughput": {
            "p50": 59,
            "p75": 41,
            "p90": 29.8,
            "p95": 23,
            "p99": 13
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
          "cacheHitRate": 0.8261008014620125,
          "streamCancellation": false,
          "throughput": {
            "p50": 261,
            "p75": 190,
            "p90": 132.1,
            "p95": 94.55,
            "p99": 40.91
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
          "cacheHitRate": 0.5007635413371067,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 107.5,
            "p90": 69.2,
            "p95": 59,
            "p99": 28.7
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
          "cacheHitRate": 0.9158758203697214,
          "streamCancellation": false,
          "throughput": {
            "p50": 265.5,
            "p75": 189.75,
            "p90": 137,
            "p95": 109,
            "p99": 72.61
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
          "cacheHitRate": 0.02885550759557154,
          "streamCancellation": false,
          "throughput": {
            "p50": 144,
            "p75": 103,
            "p90": 72,
            "p95": 55,
            "p99": 27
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
          "cacheHitRate": 0.9297465602056176,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 111,
            "p90": 72,
            "p95": 56,
            "p99": 31.78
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
          "cacheHitRate": 0.9833485211078159,
          "streamCancellation": false,
          "throughput": {
            "p50": 276,
            "p75": 199,
            "p90": 152,
            "p95": 129,
            "p99": 87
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
          "cacheHitRate": 0.2643037719526637,
          "streamCancellation": false,
          "throughput": {
            "p50": 300,
            "p75": 179,
            "p90": 116,
            "p95": 97,
            "p99": 59.18
          }
        }
      ]
    },
    {
      "id": "recursive/flint-v1.1:free",
      "name": "Flint 1.1 (free)",
      "rank": 29,
      "volume": "397B",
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
          "cacheHitRate": 0.8259807968532904,
          "streamCancellation": false,
          "throughput": {
            "p50": 34,
            "p75": 27,
            "p90": 22,
            "p95": 19,
            "p99": 13
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 30,
      "volume": "385B",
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
          "cacheHitRate": 0.909638317037077,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 43,
            "p90": 37,
            "p95": 30,
            "p99": 17.34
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
          "cacheHitRate": 0.8162238692873177,
          "streamCancellation": true,
          "throughput": {
            "p50": 256,
            "p75": 182,
            "p90": 134,
            "p95": 108,
            "p99": 65.57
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
          "cacheHitRate": 0.8861690681473443,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 37,
            "p90": 29,
            "p95": 23.5,
            "p99": 15.7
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
          "cacheHitRate": 0.9017216085821627,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 57,
            "p90": 43,
            "p95": 36,
            "p99": 24.02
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
          "cacheHitRate": 0.9972648831727283,
          "streamCancellation": false,
          "throughput": {
            "p50": 24,
            "p75": 18,
            "p90": 14,
            "p95": 12,
            "p99": 10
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
          "cacheHitRate": 0.8229963960479985,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 112.25,
            "p90": 82.4,
            "p95": 69.3,
            "p99": 52.01
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1214:tee",
      "name": "DeepSeek V4.1 Flash 1214 (TEE)",
      "rank": 31,
      "volume": "366B",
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
          "cacheHitRate": 0.9607394540975915,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 69,
            "p90": 50,
            "p95": 40,
            "p99": 21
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
          "cacheHitRate": 0.9533739819886805,
          "streamCancellation": false,
          "throughput": {
            "p50": 179,
            "p75": 101,
            "p90": 54.3,
            "p95": 36.15,
            "p99": 23.06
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
          "cacheHitRate": 0.7478370174661476,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 70,
            "p90": 36,
            "p95": 25,
            "p99": 13
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 32,
      "volume": "351B",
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
          "cacheHitRate": 0.7878627313256068,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 84,
            "p90": 65,
            "p95": 54,
            "p99": 33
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
          "cacheHitRate": 0.3381758534707543,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 60,
            "p90": 44,
            "p95": 37,
            "p99": 28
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
          "cacheHitRate": 0.9473020956322566,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 60,
            "p90": 44,
            "p95": 35,
            "p99": 22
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
          "cacheHitRate": 0.3482103445769353,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 71,
            "p90": 58,
            "p95": 43.1,
            "p99": 29.02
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
          "cacheHitRate": 0.582606703139188,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 78,
            "p90": 64,
            "p95": 56,
            "p99": 42
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo",
      "rank": 33,
      "volume": "289B",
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
            "p50": 86,
            "p75": 62,
            "p90": 48,
            "p95": 41,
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
          "cacheHitRate": 0.3506361920605631,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 56,
            "p90": 44,
            "p95": 27.55,
            "p99": 13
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
            "p50": 160,
            "p75": 121,
            "p90": 91,
            "p95": 64,
            "p99": 39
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
          "cacheHitRate": 0.7574410606854377,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 41,
            "p90": 34,
            "p95": 29,
            "p99": 17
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
          "cacheHitRate": 0.3288342344992808,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 54,
            "p90": 36,
            "p95": 22,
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
          "cacheHitRate": 0.4298873308911262,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 35,
            "p90": 29,
            "p95": 27,
            "p99": 24
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 34,
      "volume": "275B",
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
          "cacheHitRate": 0.6793785441649786,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 54,
            "p90": 46,
            "p95": 41,
            "p99": 30.91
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
          "cacheHitRate": 0.37524732042204045,
          "streamCancellation": true,
          "throughput": {
            "p50": 72,
            "p75": 62,
            "p90": 53,
            "p95": 48,
            "p99": 38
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
          "cacheHitRate": 0.4646831989898172,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 89,
            "p90": 74,
            "p95": 66,
            "p99": 54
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
          "cacheHitRate": 0.6784625811674141,
          "streamCancellation": true,
          "throughput": {
            "p50": 35,
            "p75": 28,
            "p90": 21,
            "p95": 17,
            "p99": 12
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
          "cacheHitRate": 0.5421632250627356,
          "streamCancellation": true,
          "throughput": {
            "p50": 248,
            "p75": 203,
            "p90": 166.1,
            "p95": 147,
            "p99": 106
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
          "cacheHitRate": 0.387411091732518,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 42,
            "p90": 35,
            "p95": 31,
            "p99": 23
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.074,
            0.066,
            0.158
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "6a042b7a-82b2-425b-8d0f-4834f7be44dd",
          "cacheHitRate": 0.33697284854801857,
          "streamCancellation": false,
          "throughput": {
            "p50": 182,
            "p75": 142,
            "p90": 113.8,
            "p95": 99,
            "p99": 71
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
          "cacheHitRate": 0.19774015282979387,
          "streamCancellation": false,
          "throughput": {
            "p50": 250,
            "p75": 223,
            "p90": 179,
            "p95": 157,
            "p99": 128.91
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4/us",
          "tier": null,
          "rates": [
            0.1,
            0.1,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "8727923e-c4b6-4dac-b5d5-6f2238b35a25",
          "cacheHitRate": 0.3326916021981243,
          "streamCancellation": true,
          "throughput": {
            "p50": 289,
            "p75": 248,
            "p90": 211.8,
            "p95": 174.6,
            "p99": 116.94
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.1,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "000e507a-4d52-4dee-927a-8ece3a7b0c28",
          "cacheHitRate": 0.38392143207783447,
          "streamCancellation": true,
          "throughput": {
            "p50": 312,
            "p75": 273,
            "p90": 228,
            "p95": 195.05,
            "p99": 117.22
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
          "cacheHitRate": 0.3034426429145176,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 130.25,
            "p90": 115.1,
            "p95": 109.1,
            "p99": 99.05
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
          "cacheHitRate": 0.05307739896667614,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 69,
            "p90": 44,
            "p95": 35,
            "p99": 23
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
            "p50": 240,
            "p75": 184,
            "p90": 112,
            "p95": 80,
            "p99": 39.4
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
            "p50": 314,
            "p75": 228,
            "p90": 146.4,
            "p95": 121,
            "p99": 64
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
            "p50": 78,
            "p75": 54,
            "p90": 40.2,
            "p95": 34.6,
            "p99": 23.84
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
          "cacheHitRate": 0.29849038089089736,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 149,
            "p90": 125,
            "p95": 114,
            "p99": 89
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
            "p50": 221,
            "p75": 180,
            "p90": 144.6,
            "p95": 131.2,
            "p99": 64.24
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
          "cacheHitRate": 0.44466150878598226,
          "streamCancellation": false,
          "throughput": {
            "p50": 578,
            "p75": 458,
            "p90": 324,
            "p95": 269,
            "p99": 178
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
          "cacheHitRate": 0.7796520648150077,
          "streamCancellation": true,
          "throughput": {
            "p50": 715,
            "p75": 481,
            "p90": 407,
            "p95": 342,
            "p99": 247.91
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 35,
      "volume": "270B",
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
          "cacheHitRate": 0.8117751780544962,
          "streamCancellation": true,
          "throughput": {
            "p50": 80,
            "p75": 67.5,
            "p90": 53,
            "p95": 49,
            "p99": 43.74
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
          "cacheHitRate": 0.8346748250271588,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 61.5,
            "p90": 53,
            "p95": 50,
            "p99": 43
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
          "cacheHitRate": 0.6246992962726919,
          "streamCancellation": true,
          "throughput": {
            "p50": 98.5,
            "p75": 64.75,
            "p90": 31.7,
            "p95": 13.35,
            "p99": 9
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
          "cacheHitRate": 0.9271797482456939,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 71,
            "p90": 54,
            "p95": 45,
            "p99": 22.9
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
          "cacheHitRate": 0.8575212106082102,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 91,
            "p90": 65.8,
            "p95": 52,
            "p99": 26.08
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
          "cacheHitRate": 0.862808042667046,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 57,
            "p90": 47.8,
            "p95": 37,
            "p99": 22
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
          "cacheHitRate": 0.8410333550953419,
          "streamCancellation": true,
          "throughput": {
            "p50": 97.5,
            "p75": 60,
            "p90": 45.7,
            "p95": 37.35,
            "p99": 32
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
          "cacheHitRate": 0.8595929765132069,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 68.25,
            "p90": 54,
            "p95": 47,
            "p99": 19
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
          "cacheHitRate": 0.8836201510098152,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 105.75,
            "p90": 72.5,
            "p95": 48,
            "p99": 20.95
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
          "cacheHitRate": 0.8989530299310181,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 104,
            "p90": 74.6,
            "p95": 50,
            "p99": 36.68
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
          "cacheHitRate": 0.8190515742513164,
          "streamCancellation": false,
          "throughput": {
            "p50": 54,
            "p75": 42,
            "p90": 39.2,
            "p95": 38,
            "p99": 31.16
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
          "cacheHitRate": 0.8988050607115506,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 97,
            "p90": 76,
            "p95": 65,
            "p99": 43.6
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
          "cacheHitRate": 0.8826887806575006,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 37,
            "p90": 32,
            "p95": 28,
            "p99": 20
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
          "cacheHitRate": 0.5307639151261968,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 89,
            "p90": 74,
            "p95": 68.6,
            "p99": 54.72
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
          "cacheHitRate": 0.49602934586182956,
          "streamCancellation": false,
          "throughput": {
            "p50": 100,
            "p75": 77,
            "p90": 60,
            "p95": 50,
            "p99": 44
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
          "cacheHitRate": 0.5373735790858575,
          "streamCancellation": false,
          "throughput": {
            "p50": 218.5,
            "p75": 180.75,
            "p90": 134,
            "p95": 124.35,
            "p99": 64.81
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
          "cacheHitRate": 0.8834566498350921,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 111,
            "p90": 70,
            "p95": 50.85,
            "p99": 31.77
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
          "cacheHitRate": 0.3803343849059021,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 52,
            "p90": 35,
            "p95": 27,
            "p99": 14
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
          "cacheHitRate": 0.8523313027302607,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 96,
            "p90": 79,
            "p95": 63.7,
            "p99": 43.17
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
          "cacheHitRate": 0.916180887174793,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 72,
            "p90": 58.2,
            "p95": 44.4,
            "p99": 24.6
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
          "cacheHitRate": 0.5421908257360211,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 99,
            "p90": 87.4,
            "p95": 79,
            "p99": 62.84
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
          "cacheHitRate": 0.7442256039219826,
          "streamCancellation": true,
          "throughput": {
            "p50": 41,
            "p75": 37,
            "p90": 34,
            "p95": 31,
            "p99": 23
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
          "cacheHitRate": 0.8191091921207166,
          "streamCancellation": false,
          "throughput": {
            "p50": 183,
            "p75": 131,
            "p90": 82,
            "p95": 58,
            "p99": 27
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
          "cacheHitRate": 0.8181686244621742,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 73.75,
            "p90": 49.8,
            "p95": 41.85,
            "p99": 35.36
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
          "cacheHitRate": 0.6737069222672805,
          "streamCancellation": true,
          "throughput": {
            "p50": 110.5,
            "p75": 93.25,
            "p90": 82.7,
            "p95": 73.35,
            "p99": 62.01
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
          "cacheHitRate": 0.8908372034401171,
          "streamCancellation": true,
          "throughput": {
            "p50": 136,
            "p75": 104,
            "p90": 67.2,
            "p95": 47,
            "p99": 23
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
          "cacheHitRate": 0.5824250228813335,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 44,
            "p90": 31,
            "p95": 24,
            "p99": 16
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
          "cacheHitRate": 0.8712652465337779,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 114,
            "p90": 92.8,
            "p95": 85.9,
            "p99": 70.4
          }
        }
      ]
    },
    {
      "id": "amazon/ergo-1.0",
      "name": "Amazon Ergo",
      "rank": 36,
      "volume": "261B",
      "endpoints": [
        {
          "provider": "Morph",
          "tag": "morph/fp4",
          "tier": null,
          "rates": [
            0.818,
            0.03,
            2.452
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a343a86e-5ced-492c-a828-327c9361b964",
          "cacheHitRate": 0.9326135681535924,
          "streamCancellation": true,
          "throughput": {
            "p50": 251,
            "p75": 203,
            "p90": 147.8,
            "p95": 120.2,
            "p99": 77.84
          }
        },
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
          "cacheHitRate": 0.9379031685365818,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 103.5,
            "p90": 81,
            "p95": 67.9,
            "p99": 40.18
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
          "cacheHitRate": 0.8702019192125587,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 97,
            "p90": 74.4,
            "p95": 51.4,
            "p99": 33.04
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
          "cacheHitRate": 0.9215730023771681,
          "streamCancellation": true,
          "throughput": {
            "p50": 205.5,
            "p75": 159,
            "p90": 103.8,
            "p95": 77.35,
            "p99": 45.22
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
          "cacheHitRate": 0.635030198446937,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 91,
            "p90": 74,
            "p95": 64,
            "p99": 50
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
          "cacheHitRate": 0.9643363933869582,
          "streamCancellation": true,
          "throughput": {
            "p50": 163.5,
            "p75": 117,
            "p90": 79,
            "p95": 65.85,
            "p99": 47.97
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
          "cacheHitRate": 0.9194222968829571,
          "streamCancellation": false,
          "throughput": {
            "p50": 219.5,
            "p75": 125.75,
            "p90": 62.1,
            "p95": 38,
            "p99": 21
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
          "cacheHitRate": 0.5896218062309532,
          "streamCancellation": false,
          "throughput": {
            "p50": 164,
            "p75": 83,
            "p90": 44,
            "p95": 31,
            "p99": 19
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
          "cacheHitRate": 0.04340353274937359,
          "streamCancellation": true,
          "throughput": {
            "p50": 119.5,
            "p75": 99,
            "p90": 65.9,
            "p95": 54.45,
            "p99": 31
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 37,
      "volume": "253B",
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
          "cacheHitRate": 0.18818170202413156,
          "streamCancellation": false,
          "throughput": {
            "p50": 88,
            "p75": 70,
            "p90": 45,
            "p95": 28.1,
            "p99": 22.24
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.04,
            0.034,
            1.308
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3b527ad0-c5e2-4b70-a913-8774d5b1a887",
          "cacheHitRate": 0.623185808039934,
          "streamCancellation": false,
          "throughput": {
            "p50": 170.5,
            "p75": 145,
            "p90": 100.3,
            "p95": 77.95,
            "p99": 52.26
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
          "cacheHitRate": 0.7561077526314186,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 73,
            "p90": 45,
            "p95": 35,
            "p99": 22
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
          "cacheHitRate": 0.5788647208694172,
          "streamCancellation": true,
          "throughput": {
            "p50": 235,
            "p75": 180,
            "p90": 111,
            "p95": 94,
            "p99": 64.67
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
          "cacheHitRate": 0.5989209150835523,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 135,
            "p90": 102,
            "p95": 78,
            "p99": 42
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
          "cacheHitRate": 0.09524891897888829,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 66.75,
            "p90": 33.9,
            "p95": 29.9,
            "p99": 22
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
          "cacheHitRate": 0.7966395151213955,
          "streamCancellation": false,
          "throughput": {
            "p50": 193,
            "p75": 114,
            "p90": 85,
            "p95": 70.35,
            "p99": 33.87
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.11,
            0.033,
            1.24
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "eeb1535c-fe6e-4fcf-b8f3-b1dbc128baef",
          "cacheHitRate": 0.4849214846245635,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 52,
            "p90": 46,
            "p95": 43,
            "p99": 30.2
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
          "cacheHitRate": 0.8387718650987892,
          "streamCancellation": false,
          "throughput": {
            "p50": 129.5,
            "p75": 118,
            "p90": 105,
            "p95": 99,
            "p99": 82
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
          "cacheHitRate": 0.31162547538261254,
          "streamCancellation": false,
          "throughput": {
            "p50": 224,
            "p75": 200,
            "p90": 166,
            "p95": 142,
            "p99": 102.54
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8/us",
          "tier": null,
          "rates": [
            0.15,
            0.045,
            1.29
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "02252ee2-d5fc-4c25-8020-f59d3bcd4bed",
          "cacheHitRate": 0.4217641267889177,
          "streamCancellation": false,
          "throughput": {
            "p50": 255,
            "p75": 160,
            "p90": 95,
            "p95": 89,
            "p99": 57.4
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
          "cacheHitRate": 0.50926571609007,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 49,
            "p90": 39,
            "p95": 34,
            "p99": 25
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.161,
            0.034,
            1.476
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a5d87341-6ae9-4c73-94c3-447f3c3b6373",
          "cacheHitRate": 0.10680996120233807,
          "streamCancellation": false,
          "throughput": {
            "p50": 135,
            "p75": 58,
            "p90": 33,
            "p95": 27,
            "p99": 19.64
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
          "cacheHitRate": 0.8954245248506852,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 33,
            "p90": 19,
            "p95": 12.1,
            "p99": 8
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
          "cacheHitRate": 0.7046155134126124,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 101,
            "p90": 80,
            "p95": 66.4,
            "p99": 31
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
          "cacheHitRate": 0.7058472257959877,
          "streamCancellation": true,
          "throughput": {
            "p50": 166,
            "p75": 138,
            "p90": 115,
            "p95": 102,
            "p99": 78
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
          "cacheHitRate": 0.4422363563048703,
          "streamCancellation": true,
          "throughput": {
            "p50": 209.5,
            "p75": 92,
            "p90": 44.3,
            "p95": 30.15,
            "p99": 14.26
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
          "cacheHitRate": 0.6447991432097889,
          "streamCancellation": true,
          "throughput": {
            "p50": 30,
            "p75": 27,
            "p90": 25,
            "p95": 23,
            "p99": 18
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
          "cacheHitRate": 0.9174065495294261,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 41,
            "p90": 29.2,
            "p95": 23.4,
            "p99": 12.16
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
          "cacheHitRate": 0.18719729098617646,
          "streamCancellation": true,
          "throughput": {
            "p50": 202,
            "p75": 157,
            "p90": 109,
            "p95": 84,
            "p99": 42.94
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
            "p50": 25,
            "p75": 15,
            "p90": 6,
            "p95": 5,
            "p99": 4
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
          "cacheHitRate": 0.9876248063148915,
          "streamCancellation": false,
          "throughput": {
            "p50": 66.5,
            "p75": 42,
            "p90": 20,
            "p95": 17,
            "p99": 12.31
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
          "cacheHitRate": 0.026991205296513807,
          "streamCancellation": false,
          "throughput": {
            "p50": 174,
            "p75": 124,
            "p90": 98,
            "p95": 82.25,
            "p99": 59.09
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
            "p50": 43,
            "p75": 39,
            "p90": 34,
            "p95": 27.6,
            "p99": 16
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
          "cacheHitRate": 0.5920700546989084,
          "streamCancellation": true,
          "throughput": {
            "p50": 721,
            "p75": 400,
            "p90": 193.6,
            "p95": 168.4,
            "p99": 104
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 38,
      "volume": "234B",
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
          "cacheHitRate": 0.6399550153933877,
          "streamCancellation": false,
          "throughput": {
            "p50": 18,
            "p75": 16,
            "p90": 13,
            "p95": 11,
            "p99": 8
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
          "cacheHitRate": 0.6890694902495438,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 16,
            "p90": 11,
            "p95": 9,
            "p99": 6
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
          "cacheHitRate": 0.4393856518971386,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 23,
            "p90": 17,
            "p95": 15,
            "p99": 10
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/fast",
          "tier": "priority",
          "rates": [
            1.35,
            0.28,
            4.4
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "17fc7e7a-67f5-441c-99b0-10674073e7f7",
          "cacheHitRate": 0.7172068440433106,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 46,
            "p90": 35,
            "p95": 30,
            "p99": 20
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
          "cacheHitRate": 0.7104931089908935,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 51,
            "p90": 36,
            "p95": 29,
            "p99": 18
          }
        }
      ]
    },
    {
      "id": "meta/muse-glimmer-1.5",
      "name": "Muse Glimmer 1.5",
      "rank": 39,
      "volume": "227B",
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
          "cacheHitRate": 0.6505845331024358,
          "streamCancellation": true,
          "throughput": {
            "p50": 151.5,
            "p75": 119.25,
            "p90": 74.8,
            "p95": 58,
            "p99": 37.85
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
          "cacheHitRate": 0.7366881633625665,
          "streamCancellation": false,
          "throughput": {
            "p50": 160,
            "p75": 132.75,
            "p90": 82.9,
            "p95": 57.35,
            "p99": 37.96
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
          "cacheHitRate": 0.4360475019247409,
          "streamCancellation": true,
          "throughput": {
            "p50": 81,
            "p75": 57,
            "p90": 37.7,
            "p95": 28,
            "p99": 15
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
          "cacheHitRate": 0.6242539596715322,
          "streamCancellation": false,
          "throughput": {
            "p50": 269,
            "p75": 205.5,
            "p90": 153,
            "p95": 119,
            "p99": 72.06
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
          "cacheHitRate": 0.7119567693400387,
          "streamCancellation": true,
          "throughput": {
            "p50": 214,
            "p75": 123,
            "p90": 77,
            "p95": 60,
            "p99": 41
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
          "cacheHitRate": 0.805437939348749,
          "streamCancellation": false,
          "throughput": {
            "p50": 278,
            "p75": 200,
            "p90": 148,
            "p95": 123,
            "p99": 88
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
      "rank": 40,
      "volume": "168B",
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
          "cacheHitRate": 0.7212492938500518,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 73,
            "p90": 53,
            "p95": 40.55,
            "p99": 21
          }
        }
      ]
    },
    {
      "id": "prime-intellect/intellect-4:free",
      "name": "INTELLECT-4 (free)",
      "rank": 41,
      "volume": "165B",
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
          "cacheHitRate": 0.8438653795629328,
          "streamCancellation": false,
          "throughput": {
            "p50": 148,
            "p75": 107,
            "p90": 67,
            "p95": 45,
            "p99": 20
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-20b",
      "name": "gpt-oss-20b",
      "rank": 42,
      "volume": "138B",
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
          "cacheHitRate": 0.25275221448406393,
          "streamCancellation": false,
          "throughput": {
            "p50": 90,
            "p75": 71,
            "p90": 53,
            "p95": 42,
            "p99": 25.82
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
          "cacheHitRate": 0.5103655378393448,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 87,
            "p90": 74,
            "p95": 67,
            "p99": 51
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
          "cacheHitRate": 0.6791615001977949,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 80,
            "p90": 61,
            "p95": 50,
            "p99": 36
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
          "cacheHitRate": 0.23412028436582497,
          "streamCancellation": true,
          "throughput": {
            "p50": 213,
            "p75": 174,
            "p90": 142,
            "p95": 122,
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
          "cacheHitRate": 0.5022467644741089,
          "streamCancellation": true,
          "throughput": {
            "p50": 140,
            "p75": 114,
            "p90": 96,
            "p95": 86,
            "p99": 67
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
          "cacheHitRate": 0.49032916978112845,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 141,
            "p90": 129,
            "p95": 117,
            "p99": 108.84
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
            "p50": 114,
            "p75": 87.25,
            "p90": 56.7,
            "p95": 40.8,
            "p99": 33.69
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
            "p50": 327,
            "p75": 251,
            "p90": 191,
            "p95": 161.55,
            "p99": 98.44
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
            "p50": 149,
            "p75": 112,
            "p90": 86,
            "p95": 73,
            "p99": 53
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
          "cacheHitRate": 0.49942640617708123,
          "streamCancellation": false,
          "throughput": {
            "p50": 569.5,
            "p75": 385,
            "p90": 264,
            "p95": 216,
            "p99": 156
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
          "cacheHitRate": 0.36437267296265097,
          "streamCancellation": false,
          "throughput": {
            "p50": 165,
            "p75": 89,
            "p90": 75,
            "p95": 67,
            "p99": 44
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 43,
      "volume": "126B",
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
          "cacheHitRate": 0.0921161657884624,
          "streamCancellation": false,
          "throughput": {
            "p50": 49,
            "p75": 42,
            "p90": 35,
            "p95": 30,
            "p99": 22.91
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
          "cacheHitRate": 0.5214181265112531,
          "streamCancellation": false,
          "throughput": {
            "p50": 270,
            "p75": 188,
            "p90": 123,
            "p95": 87,
            "p99": 53.47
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1202fc7c-2fd7-4678-ab1b-a43c8aeb3465",
          "cacheHitRate": 0.43764201572149597,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 51,
            "p90": 39.8,
            "p95": 35.1,
            "p99": 29.62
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
          "cacheHitRate": 0.628343057670674,
          "streamCancellation": false,
          "throughput": {
            "p50": 130,
            "p75": 88.25,
            "p90": 56,
            "p95": 46,
            "p99": 31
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
          "cacheHitRate": 0.16732386716718697,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 125,
            "p90": 99,
            "p95": 83,
            "p99": 56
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
          "cacheHitRate": 0.13140930606563678,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 44,
            "p90": 37,
            "p95": 33,
            "p99": 28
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
          "cacheHitRate": 0.7795437225830529,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 121,
            "p90": 81.7,
            "p95": 66,
            "p99": 45.54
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8858bfd6-7383-41fa-8cc1-f14511cb2e09",
          "cacheHitRate": 0.24604525328686408,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 129,
            "p90": 84,
            "p95": 53,
            "p99": 29.4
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
          "cacheHitRate": 0.6558297050603332,
          "streamCancellation": false,
          "throughput": {
            "p50": 245,
            "p75": 163,
            "p90": 118,
            "p95": 99.7,
            "p99": 64.96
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
          "cacheHitRate": 0.2983994362839652,
          "streamCancellation": true,
          "throughput": {
            "p50": 115,
            "p75": 89,
            "p90": 45,
            "p95": 33,
            "p99": 20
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
          "cacheHitRate": 0.3327222187567039,
          "streamCancellation": false,
          "throughput": {
            "p50": 185,
            "p75": 136,
            "p90": 102,
            "p95": 84,
            "p99": 56.2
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
            "p50": 65,
            "p75": 51,
            "p90": 39,
            "p95": 31,
            "p99": 12.92
          }
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 44,
      "volume": "82B",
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
          "cacheHitRate": 0.43912555935606773,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 131,
            "p90": 77,
            "p95": 51,
            "p99": 19
          }
        }
      ]
    },
    {
      "id": "qwen/qwen4-35b-a3b:tee",
      "name": "Qwen4 35B A3B (TEE)",
      "rank": 45,
      "volume": "78.2B",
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ba4b6e5f-0374-4016-baea-3ceb3df055aa",
          "cacheHitRate": 0.895197948143089,
          "streamCancellation": true,
          "throughput": {
            "p50": 270,
            "p75": 234,
            "p90": 190,
            "p95": 146.65,
            "p99": 88.73
          }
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
          "cacheHitRate": 0.8644666588005638,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 39.5,
            "p90": 21,
            "p95": 16,
            "p99": 11
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 46,
      "volume": "76.7B",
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
          "cacheHitRate": 0.7377945625086686,
          "streamCancellation": false,
          "throughput": {
            "p50": 23,
            "p75": 16,
            "p90": 13,
            "p95": 11,
            "p99": 7.25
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
          "cacheHitRate": 0.7049594825959141,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 128,
            "p90": 100,
            "p95": 86,
            "p99": 70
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
          "cacheHitRate": 0.3807736246156527,
          "streamCancellation": false,
          "throughput": {
            "p50": 143.5,
            "p75": 113.75,
            "p90": 88.7,
            "p95": 77.35,
            "p99": 51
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
          "cacheHitRate": 0.8421550575850627,
          "streamCancellation": true,
          "throughput": {
            "p50": 321,
            "p75": 224,
            "p90": 161,
            "p95": 124,
            "p99": 73.44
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
          "cacheHitRate": 0.8838682161935626,
          "streamCancellation": false,
          "throughput": {
            "p50": 154,
            "p75": 99,
            "p90": 79,
            "p95": 67.9,
            "p99": 55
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
          "cacheHitRate": 0.7662618244394668,
          "streamCancellation": true,
          "throughput": {
            "p50": 381,
            "p75": 210,
            "p90": 119.4,
            "p95": 101,
            "p99": 76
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
          "cacheHitRate": 0.2009304341725117,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 146,
            "p90": 98,
            "p95": 83.4,
            "p99": 63.68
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
          "cacheHitRate": 0.7609758207864068,
          "streamCancellation": true,
          "throughput": {
            "p50": 381,
            "p75": 301,
            "p90": 217,
            "p95": 173,
            "p99": 97.8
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
          "cacheHitRate": 0.5577691745828031,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 148,
            "p90": 96,
            "p95": 81,
            "p99": 66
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
          "cacheHitRate": 0.8764476924298992,
          "streamCancellation": true,
          "throughput": {
            "p50": 253,
            "p75": 203,
            "p90": 168.4,
            "p95": 146.8,
            "p99": 135.18
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 47,
      "volume": "67.5B",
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
          "cacheHitRate": 0.5552696562419615,
          "streamCancellation": true,
          "throughput": {
            "p50": 55,
            "p75": 46,
            "p90": 41,
            "p95": 36,
            "p99": 30.11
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
          "cacheHitRate": 0.6886371003728164,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 77,
            "p90": 62,
            "p95": 49.4,
            "p99": 34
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
          "status": -5,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "594fca7f-d43f-49b3-83eb-a7c906810e8b",
          "cacheHitRate": 0.7662877135527406,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 18,
            "p90": 13,
            "p95": 11,
            "p99": 7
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
          "cacheHitRate": 0.7368985199192407,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 81,
            "p90": 64,
            "p95": 55,
            "p99": 37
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
          "cacheHitRate": 0.7163342623555476,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 58.5,
            "p90": 34,
            "p95": 28.9,
            "p99": 20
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
          "cacheHitRate": 0.7905323911588664,
          "streamCancellation": true,
          "throughput": {
            "p50": 23,
            "p75": 18,
            "p90": 14,
            "p95": 10,
            "p99": 5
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
          "cacheHitRate": 0.547930908762286,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 43,
            "p90": 30,
            "p95": 28.1,
            "p99": 26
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
          "cacheHitRate": 0.7531293991495056,
          "streamCancellation": false,
          "throughput": {
            "p50": 24,
            "p75": 20,
            "p90": 18,
            "p95": 17,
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
          "cacheHitRate": 0.6409964177132635,
          "streamCancellation": true,
          "throughput": {
            "p50": 101.5,
            "p75": 61.75,
            "p90": 42,
            "p95": 28,
            "p99": 17.37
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "90b5957c-b5ba-485a-9b23-d3e9a8abffc1",
          "streamCancellation": true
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
          "cacheHitRate": 0.7320200426405604,
          "streamCancellation": true,
          "throughput": {
            "p50": 23.5,
            "p75": 18,
            "p90": 14,
            "p95": 11.45,
            "p99": 6.47
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5-9B",
      "rank": 48,
      "volume": "60.2B",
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
          "cacheHitRate": 0.10866652441932399,
          "streamCancellation": false,
          "throughput": {
            "p50": 173,
            "p75": 134.25,
            "p90": 93.1,
            "p95": 62.05,
            "p99": 19.81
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
          "cacheHitRate": 0.03592855413789258,
          "streamCancellation": false,
          "throughput": {
            "p50": 81.5,
            "p75": 63.75,
            "p90": 51,
            "p95": 43.05,
            "p99": 26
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
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "a764e0ee-804a-42cf-960e-5b0bb0b43edc",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 18,
            "p90": 11,
            "p95": 9,
            "p99": 8.12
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
          "cacheHitRate": 0.12071709499700715,
          "streamCancellation": false,
          "throughput": {
            "p50": 160,
            "p75": 127,
            "p90": 99,
            "p95": 74,
            "p99": 39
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
            "p50": 70,
            "p75": 67,
            "p90": 63,
            "p95": 61,
            "p99": 53.17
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
            "p50": 113,
            "p75": 93,
            "p90": 78,
            "p95": 69,
            "p99": 34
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
          "cacheHitRate": 0.028001375946655607,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 56,
            "p90": 9,
            "p95": 8,
            "p99": 5.52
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
            "p50": 100,
            "p75": 85,
            "p90": 72,
            "p95": 63,
            "p99": 19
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
          "cacheHitRate": 0.08531697626598822,
          "streamCancellation": false,
          "throughput": {
            "p50": 192,
            "p75": 137.25,
            "p90": 68.7,
            "p95": 55.55,
            "p99": 45.67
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "00d506d9-a5e9-4382-a2b9-d54732365594",
          "cacheHitRate": 0.6509933685046494,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 50,
            "p90": 46.8,
            "p95": 44.9,
            "p99": 8.16
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-chat-v3.1",
      "name": "DeepSeek V3.1",
      "rank": 49,
      "volume": "43.4B",
      "endpoints": [
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.25,
            0.13,
            0.95
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "012f7d1f-23d4-4d03-9aa3-432d8ad82757",
          "cacheHitRate": 0.6698127048245303,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 45,
            "p90": 37,
            "p95": 33,
            "p99": 26
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.27,
            null,
            1
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "5d5c9c1d-af0d-4e4a-8aee-c5cd2b3883f3",
          "cacheHitRate": 0.8341509605969161,
          "streamCancellation": false,
          "throughput": {
            "p50": 22,
            "p75": 21,
            "p90": 20,
            "p95": 19,
            "p99": 16.51
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 50,
      "volume": "42.9B",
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
          "cacheHitRate": 0.9331687695554665,
          "streamCancellation": false,
          "throughput": {
            "p50": 104,
            "p75": 72,
            "p90": 53,
            "p95": 37,
            "p99": 17
          }
        }
      ]
    }
  ],
  "refreshedAt": "2027-01-02T02:01:05.119Z"
};
