window.OPEN_MODEL_DATA = {
  "weekThrough": "2026-12-27",
  "pricingDate": "2026-12-28",
  "models": [
    {
      "id": "deepseek/deepseek-v4.1-flash-1214",
      "name": "DeepSeek V4.1 Flash 1214",
      "rank": 1,
      "volume": "118T",
      "endpoints": [
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            0.02,
            0.018,
            0.1
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7dcea877-6582-4788-b7ce-e366f7160407",
          "cacheHitRate": 0.7891322168848829,
          "streamCancellation": false,
          "throughput": {
            "p50": 133,
            "p75": 91,
            "p90": 62,
            "p95": 47,
            "p99": 26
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
          "cacheHitRate": 0.9446509665020882,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 74,
            "p90": 53,
            "p95": 44,
            "p99": 25.91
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
          "cacheHitRate": 0.9373868338130534,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 67,
            "p90": 38,
            "p95": 26,
            "p99": 11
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
          "cacheHitRate": 0.865122898332082,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 84,
            "p90": 64,
            "p95": 54,
            "p99": 32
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
          "cacheHitRate": 0.9518783319009659,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 63,
            "p90": 39,
            "p95": 29,
            "p99": 14
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.045,
            0.002,
            0.27
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "725f32d8-566a-49fb-90d1-549e6f6205af",
          "cacheHitRate": 0.9517372508009491,
          "streamCancellation": true,
          "throughput": {
            "p50": 204,
            "p75": 158,
            "p90": 120,
            "p95": 103,
            "p99": 63
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp8",
          "tier": null,
          "rates": [
            0.05,
            0.002,
            0.3
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4da5303c-fd8d-49a2-a213-bd03563bf5a5",
          "cacheHitRate": 0.9277636534943198,
          "streamCancellation": false,
          "throughput": {
            "p50": 188,
            "p75": 138,
            "p90": 99,
            "p95": 84,
            "p99": 54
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
          "cacheHitRate": 0.9462617740767739,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 96,
            "p90": 69,
            "p95": 59,
            "p99": 33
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
          "cacheHitRate": 0.9569014397569209,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 87,
            "p90": 57,
            "p95": 48,
            "p99": 35
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/us",
          "tier": null,
          "rates": [
            0.0575,
            0.00492,
            0.45
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "65550b26-4ef3-48a7-80e0-26796399b134",
          "cacheHitRate": 0.8935417456025575,
          "streamCancellation": true,
          "throughput": {
            "p50": 189,
            "p75": 134,
            "p90": 92,
            "p95": 71,
            "p99": 46.91
          }
        },
        {
          "provider": "Together",
          "tag": "together/spot",
          "tier": null,
          "rates": [
            0.06,
            0.0012,
            0.24
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "af95cb8e-0b56-46b8-b078-85751ea25285",
          "cacheHitRate": 0.9273391861434407,
          "streamCancellation": true,
          "throughput": {
            "p50": 221,
            "p75": 175,
            "p90": 129,
            "p95": 108,
            "p99": 41
          }
        },
        {
          "provider": "Hyperbolic",
          "tag": "hyperbolic/fp4",
          "tier": null,
          "rates": [
            0.063525,
            0.001271,
            0.2541
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "9775e509-becc-4db2-8a84-4a3f31e7a043",
          "cacheHitRate": 0.9364468885726405,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 118,
            "p90": 61,
            "p95": 32,
            "p99": 17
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
          "cacheHitRate": 0.9372304296876235,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 93,
            "p90": 71,
            "p95": 59,
            "p99": 36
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
          "cacheHitRate": 0.9463590253084279,
          "streamCancellation": false,
          "throughput": {
            "p50": 159,
            "p75": 125,
            "p90": 85.1,
            "p95": 67,
            "p99": 39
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
          "cacheHitRate": 0.9550756848804677,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 130,
            "p90": 94,
            "p95": 74,
            "p99": 41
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
          "cacheHitRate": 0.9385453405734544,
          "streamCancellation": true,
          "throughput": {
            "p50": 219,
            "p75": 139,
            "p90": 77,
            "p95": 52,
            "p99": 20.77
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
          "cacheHitRate": 0.9503219387142817,
          "streamCancellation": true,
          "throughput": {
            "p50": 164,
            "p75": 114,
            "p90": 82,
            "p95": 65,
            "p99": 40
          }
        },
        {
          "provider": "Krea",
          "tag": "krea/fp8",
          "tier": null,
          "rates": [
            0.075,
            0.0015,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a4cfd0a2-2346-40c5-9733-874c85cafee4",
          "cacheHitRate": 0.9224013578103666,
          "streamCancellation": false,
          "throughput": {
            "p50": 183,
            "p75": 124,
            "p90": 90,
            "p95": 79,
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
          "cacheHitRate": 0.9396458845548846,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 43,
            "p90": 28,
            "p95": 20,
            "p99": 10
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
          "cacheHitRate": 0.9276441406679417,
          "streamCancellation": false,
          "throughput": {
            "p50": 180,
            "p75": 129,
            "p90": 96,
            "p95": 82,
            "p99": 49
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
          "cacheHitRate": 0.9082294097636434,
          "streamCancellation": false,
          "throughput": {
            "p50": 163,
            "p75": 120,
            "p90": 76,
            "p95": 57.9,
            "p99": 27
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            0.09,
            0.0006,
            0.24
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "247a189b-6a80-404c-aa53-ba6ead31484d",
          "cacheHitRate": 0.9377175110151438,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 116,
            "p90": 83,
            "p95": 70,
            "p99": 50
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4",
          "tier": null,
          "rates": [
            0.09,
            0.0006,
            0.24
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "fd8babcc-adbd-4594-b640-d34ef271c560",
          "cacheHitRate": 0.9475617197317675,
          "streamCancellation": true,
          "throughput": {
            "p50": 189,
            "p75": 122,
            "p90": 84,
            "p95": 72,
            "p99": 51.91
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
          "cacheHitRate": 0.9226510409656511,
          "streamCancellation": false,
          "throughput": {
            "p50": 223,
            "p75": 196,
            "p90": 157,
            "p95": 133,
            "p99": 81.91
          }
        },
        {
          "provider": "Anyscale",
          "tag": "anyscale",
          "tier": null,
          "rates": [
            0.09,
            0.0018,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c21d5ca7-20b4-45e0-8ee3-d15c02fe1de4",
          "cacheHitRate": 0.9481640459436316,
          "streamCancellation": false,
          "throughput": {
            "p50": 197,
            "p75": 133,
            "p90": 92,
            "p95": 73,
            "p99": 41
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
          "cacheHitRate": 0.9430359913420437,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 156,
            "p90": 124,
            "p95": 97,
            "p99": 48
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
          "cacheHitRate": 0.9385374253137232,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 104,
            "p90": 80,
            "p95": 67,
            "p99": 42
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
          "cacheHitRate": 0.9424364181515096,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 133.75,
            "p90": 104,
            "p95": 87,
            "p99": 46.91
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
          "cacheHitRate": 0.8427417332534898,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 126,
            "p90": 91,
            "p95": 69,
            "p99": 27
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
          "cacheHitRate": 0.9233297348068302,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 105,
            "p90": 80,
            "p95": 68,
            "p99": 50
          }
        },
        {
          "provider": "Tenstorrent",
          "tag": "tenstorrent/fp8",
          "tier": null,
          "rates": [
            0.1,
            0.01,
            0.4
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "2f8fff3a-a7c8-4a66-8189-98984f89e8b1",
          "cacheHitRate": 0.8206390690623931,
          "streamCancellation": false,
          "throughput": {
            "p50": 331,
            "p75": 196,
            "p90": 127,
            "p95": 83.6,
            "p99": 31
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
          "cacheHitRate": 0.8977664604357842,
          "streamCancellation": true,
          "throughput": {
            "p50": 130.5,
            "p75": 98,
            "p90": 77,
            "p95": 62,
            "p99": 39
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
          "cacheHitRate": 0.9508110868241656,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 85,
            "p90": 54,
            "p95": 39,
            "p99": 19.12
          }
        },
        {
          "provider": "Baidu",
          "tag": "baidu",
          "tier": null,
          "rates": [
            0.105,
            0.0021,
            0.42
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "logs",
          "endpointId": "8fca7b77-96b1-4123-9910-376c76bdcbbd",
          "cacheHitRate": 0.9351750120832715,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 97,
            "p90": 62,
            "p95": 42,
            "p99": 18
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
          "cacheHitRate": 0.9063879820751979,
          "streamCancellation": false,
          "throughput": {
            "p50": 208,
            "p75": 158,
            "p90": 126,
            "p95": 99,
            "p99": 45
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
          "cacheHitRate": 0.9512868531207673,
          "streamCancellation": false,
          "throughput": {
            "p50": 174,
            "p75": 128,
            "p90": 95,
            "p95": 79,
            "p99": 48
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream",
          "tier": null,
          "rates": [
            0.11,
            0.014,
            0.1
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "5d7134a4-93a1-4fcc-a47d-fb2b6672b14d",
          "cacheHitRate": 0.8537110778674771,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 107,
            "p90": 82,
            "p95": 72,
            "p99": 50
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
          "cacheHitRate": 0.8846822106968784,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 87,
            "p90": 64.2,
            "p95": 51.6,
            "p99": 38.12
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
          "cacheHitRate": 0.9331437657293998,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 68,
            "p90": 45,
            "p95": 35,
            "p99": 15.05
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
          "cacheHitRate": 0.942430084181732,
          "streamCancellation": false,
          "throughput": {
            "p50": 149,
            "p75": 107,
            "p90": 65,
            "p95": 51,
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
          "cacheHitRate": 0.8980901112119277,
          "streamCancellation": false,
          "throughput": {
            "p50": 236,
            "p75": 165,
            "p90": 131,
            "p95": 110,
            "p99": 64.91
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.12,
            0.003,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f0043dd7-7ff9-409f-9cb6-81f8599f5558",
          "cacheHitRate": 0.9469973081254125,
          "streamCancellation": false,
          "throughput": {
            "p50": 141,
            "p75": 105,
            "p90": 72,
            "p95": 53,
            "p99": 28.19
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare/fp8",
          "tier": null,
          "rates": [
            0.125,
            0,
            0.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "22a1dad1-e746-4418-b31b-e883ee8e60c2",
          "cacheHitRate": 0.9299627564065783,
          "streamCancellation": true,
          "throughput": {
            "p50": 108,
            "p75": 67,
            "p90": 41,
            "p95": 29,
            "p99": 17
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
          "cacheHitRate": 0.9234960160976633,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 120,
            "p90": 87.1,
            "p95": 71,
            "p99": 44
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8/us",
          "tier": null,
          "rates": [
            0.14,
            0.006,
            0.22
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1113c015-024c-494b-b9ae-1a0733e93edc",
          "cacheHitRate": 0.9466338396118487,
          "streamCancellation": true,
          "throughput": {
            "p50": 183,
            "p75": 135,
            "p90": 102,
            "p95": 90,
            "p99": 66
          }
        },
        {
          "provider": "InferenceNet",
          "tag": "inference-net/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.006,
            0.22
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "d033dd49-d7a4-4bba-abb7-ba47cc77da18",
          "cacheHitRate": 0.941238098704807,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 133,
            "p90": 100,
            "p95": 89,
            "p99": 67.91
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
          "cacheHitRate": 0.9637561526844705,
          "streamCancellation": true,
          "throughput": {
            "p50": 215.5,
            "p75": 122,
            "p90": 68,
            "p95": 41,
            "p99": 13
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
          "cacheHitRate": 0.9313911009651461,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 154,
            "p90": 109,
            "p95": 89.55,
            "p99": 60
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
          "cacheHitRate": 0.9649047202243489,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 135,
            "p90": 90,
            "p95": 66,
            "p99": 28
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
          "cacheHitRate": 0.9333906201745767,
          "streamCancellation": false,
          "throughput": {
            "p50": 209,
            "p75": 126,
            "p90": 84,
            "p95": 70,
            "p99": 41.46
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
          "cacheHitRate": 0.912982052264983,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 147,
            "p90": 119,
            "p95": 95,
            "p99": 53.84
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us",
          "tier": null,
          "rates": [
            0.1925,
            0.0039,
            0.77
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "e50df71f-ef5d-4d90-b73c-a0d9795ee6f4",
          "cacheHitRate": 0.8689906018775276,
          "streamCancellation": true,
          "throughput": {
            "p50": 223,
            "p75": 172,
            "p90": 121.6,
            "p95": 98,
            "p99": 58
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten",
          "tier": null,
          "rates": [
            0.1925,
            0.0039,
            0.77
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2ef6dca1-9533-4b80-b30d-9f438cea7181",
          "cacheHitRate": 0.8568241257605161,
          "streamCancellation": true,
          "throughput": {
            "p50": 266,
            "p75": 221,
            "p90": 169.1,
            "p95": 130.55,
            "p99": 68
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
          "cacheHitRate": 0.9603343066550343,
          "streamCancellation": true,
          "throughput": {
            "p50": 288,
            "p75": 206,
            "p90": 129,
            "p95": 95.55,
            "p99": 53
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
          "cacheHitRate": 0.2731850917310624,
          "streamCancellation": false,
          "throughput": {
            "p50": 62,
            "p75": 48,
            "p90": 40,
            "p95": 33,
            "p99": 22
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
          "cacheHitRate": 0.9105816181704895,
          "streamCancellation": true,
          "throughput": {
            "p50": 401,
            "p75": 270,
            "p90": 192,
            "p95": 159,
            "p99": 90.91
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
          "cacheHitRate": 0.9554665636110464,
          "streamCancellation": true,
          "throughput": {
            "p50": 256,
            "p75": 168,
            "p90": 107,
            "p95": 74,
            "p99": 42.21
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
          "cacheHitRate": 0.9526957948526752,
          "streamCancellation": true,
          "throughput": {
            "p50": 394,
            "p75": 256,
            "p90": 159,
            "p95": 113,
            "p99": 44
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
          "cacheHitRate": 0.8718520609958579,
          "streamCancellation": true,
          "throughput": {
            "p50": 253,
            "p75": 174,
            "p90": 121,
            "p95": 99,
            "p99": 56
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
          "cacheHitRate": 0.9868732369042132,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 102,
            "p90": 74,
            "p95": 61,
            "p99": 45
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
          "cacheHitRate": 0.9579391486186272,
          "streamCancellation": false,
          "throughput": {
            "p50": 153,
            "p75": 116,
            "p90": 76.1,
            "p95": 59,
            "p99": 40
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
          "cacheHitRate": 0.9474557581577416,
          "streamCancellation": true,
          "throughput": {
            "p50": 462.5,
            "p75": 266,
            "p90": 154,
            "p95": 110,
            "p99": 53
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
          "cacheHitRate": 0.942584474014436,
          "streamCancellation": true,
          "throughput": {
            "p50": 520,
            "p75": 376,
            "p90": 249,
            "p95": 190.55,
            "p99": 104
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
          "cacheHitRate": 0.9580681296475836,
          "streamCancellation": true,
          "throughput": {
            "p50": 389.5,
            "p75": 266.75,
            "p90": 196.7,
            "p95": 158,
            "p99": 93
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
          "cacheHitRate": 0.9158394480537811,
          "streamCancellation": true,
          "throughput": {
            "p50": 469,
            "p75": 336,
            "p90": 244,
            "p95": 205.7,
            "p99": 118.26
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/fast",
          "tier": "priority",
          "rates": [
            0.6,
            0.045,
            2.4
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ad31e9b1-a7e8-459a-a547-d12a06929068",
          "cacheHitRate": 0.8302940391161073,
          "streamCancellation": true,
          "throughput": {
            "p50": 393.5,
            "p75": 275.5,
            "p90": 195.7,
            "p95": 143.55,
            "p99": 77.19
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            0.65,
            0.013,
            2.6
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "d504d8cd-f00a-46f2-9587-ee08492d9ad8",
          "cacheHitRate": 0.864175702175807,
          "streamCancellation": true,
          "throughput": {
            "p50": 569,
            "p75": 350,
            "p90": 156,
            "p95": 97,
            "p99": 59.2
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
          "cacheHitRate": 0.28153908653009113,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 60,
            "p90": 45,
            "p95": 39,
            "p99": 25
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/us/fast",
          "tier": "priority",
          "rates": [
            0.7,
            0.014,
            2.8
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "7d065d8d-f0eb-48f8-9af1-b9d0847edf63",
          "cacheHitRate": 0.9307732494701427,
          "streamCancellation": true,
          "throughput": {
            "p50": 537,
            "p75": 383,
            "p90": 273,
            "p95": 207,
            "p99": 116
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
          "cacheHitRate": 0.891234534603563,
          "streamCancellation": false,
          "throughput": {
            "p50": 465,
            "p75": 326.75,
            "p90": 223,
            "p95": 173.35,
            "p99": 119.41
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "rank": 2,
      "volume": "29.1T",
      "endpoints": [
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
          "cacheHitRate": 0.6378273936161472,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 63,
            "p90": 48,
            "p95": 38,
            "p99": 24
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
          "cacheHitRate": 0.841960830440021,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 100,
            "p90": 75,
            "p95": 64,
            "p99": 44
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
          "cacheHitRate": 0.940750880224879,
          "streamCancellation": false,
          "throughput": {
            "p50": 176,
            "p75": 126,
            "p90": 88,
            "p95": 70,
            "p99": 41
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
          "cacheHitRate": 0.9439252215228123,
          "streamCancellation": true,
          "throughput": {
            "p50": 281,
            "p75": 205,
            "p90": 143,
            "p95": 109,
            "p99": 56
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.052,
            0.0144,
            0.3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "913e3d9a-dc7e-4e84-b892-35169efa3de3",
          "cacheHitRate": 0.8914045216788294,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 135,
            "p90": 96,
            "p95": 80,
            "p99": 58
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
          "cacheHitRate": 0.9336215862237387,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 120,
            "p90": 92,
            "p95": 79,
            "p99": 56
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
          "cacheHitRate": 0.7862491007968118,
          "streamCancellation": true,
          "throughput": {
            "p50": 211,
            "p75": 157,
            "p90": 120,
            "p95": 101,
            "p99": 70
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
          "cacheHitRate": 0.7461896851363783,
          "streamCancellation": true,
          "throughput": {
            "p50": 134,
            "p75": 76,
            "p90": 51,
            "p95": 39,
            "p99": 22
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
          "cacheHitRate": 0.864562595491643,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 141,
            "p90": 111,
            "p95": 94,
            "p99": 58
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
          "cacheHitRate": 0.9318335035559517,
          "streamCancellation": true,
          "throughput": {
            "p50": 196,
            "p75": 154.75,
            "p90": 121,
            "p95": 99.55,
            "p99": 58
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
          "cacheHitRate": 0.935308062093414,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 123,
            "p90": 86,
            "p95": 65,
            "p99": 33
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
          "cacheHitRate": 0.9396631110815323,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 114,
            "p90": 76,
            "p95": 59,
            "p99": 33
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
          "cacheHitRate": 0.9224214844503499,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 37,
            "p90": 29,
            "p95": 25,
            "p99": 19
          }
        },
        {
          "provider": "Cloudflare",
          "tag": "cloudflare",
          "tier": null,
          "rates": [
            0.075,
            0.003,
            0.3
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "db9c5571-00d1-4cb9-a8b1-4c99f6e3de87",
          "cacheHitRate": 0.912678395549524,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 81,
            "p90": 61,
            "p95": 51,
            "p99": 29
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
          "cacheHitRate": 0.9033493999156532,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 58,
            "p90": 37,
            "p95": 23,
            "p99": 9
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
          "cacheHitRate": 0.9577147030281837,
          "streamCancellation": true,
          "throughput": {
            "p50": 207,
            "p75": 134,
            "p90": 92,
            "p95": 69,
            "p99": 40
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
          "cacheHitRate": 0.9177848691417012,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 127,
            "p90": 86,
            "p95": 66,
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
          "endpointId": "a34868e3-d8e3-46c4-acf2-19c86ae3365a",
          "cacheHitRate": 0.9085761782070508,
          "streamCancellation": true,
          "throughput": {
            "p50": 147,
            "p75": 110,
            "p90": 84,
            "p95": 72,
            "p99": 50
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
          "cacheHitRate": 0.9066022684555551,
          "streamCancellation": true,
          "throughput": {
            "p50": 226,
            "p75": 154,
            "p90": 98,
            "p95": 72,
            "p99": 25
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs",
          "tier": null,
          "rates": [
            0.105,
            0.0021,
            0.42
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "c761fd08-36e0-4e18-9b6e-c5702325fe7e",
          "cacheHitRate": 0.9404778746563318,
          "streamCancellation": false,
          "throughput": {
            "p50": 165,
            "p75": 103,
            "p90": 59,
            "p95": 32.75,
            "p99": 10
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
          "cacheHitRate": 0.6434240267692348,
          "streamCancellation": false,
          "throughput": {
            "p50": 120,
            "p75": 110,
            "p90": 100,
            "p95": 92,
            "p99": 72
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
          "cacheHitRate": 0.9085645997504512,
          "streamCancellation": false,
          "throughput": {
            "p50": 140,
            "p75": 105,
            "p90": 77,
            "p95": 67,
            "p99": 46
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.132,
            0.0036,
            0.534
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "57183cbe-82ab-4f1b-9d23-6cfdd0f7221b",
          "cacheHitRate": 0.9414972103024141,
          "streamCancellation": true,
          "throughput": {
            "p50": 175,
            "p75": 121,
            "p90": 78,
            "p95": 57,
            "p99": 32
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
          "cacheHitRate": 0.8988059648699421,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 131,
            "p90": 93,
            "p95": 76,
            "p99": 55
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
          "cacheHitRate": 0.8563346854572184,
          "streamCancellation": false,
          "throughput": {
            "p50": 290,
            "p75": 221,
            "p90": 158,
            "p95": 120,
            "p99": 76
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
          "cacheHitRate": 0.9430560663073629,
          "streamCancellation": false,
          "throughput": {
            "p50": 194,
            "p75": 144,
            "p90": 106,
            "p95": 89,
            "p99": 57.91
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
          "cacheHitRate": 0.952678996225074,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 110,
            "p90": 74,
            "p95": 57,
            "p99": 33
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
          "cacheHitRate": 0.970988819332614,
          "streamCancellation": true,
          "throughput": {
            "p50": 219,
            "p75": 153,
            "p90": 105,
            "p95": 82,
            "p99": 46.64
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
          "cacheHitRate": 0.9357211763684413,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 110,
            "p90": 84,
            "p95": 68.8,
            "p99": 47
          }
        },
        {
          "provider": "SiliconFlow",
          "tag": "siliconflow/fp8",
          "tier": null,
          "rates": [
            0.15,
            0.003,
            0.6
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "a65c86b0-a8d7-4692-8559-5dca58395a10",
          "cacheHitRate": 0.964792730917222,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 42,
            "p90": 34.6,
            "p95": 31,
            "p99": 23.92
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
          "cacheHitRate": 0.9332038131115837,
          "streamCancellation": false,
          "throughput": {
            "p50": 147,
            "p75": 113,
            "p90": 81,
            "p95": 65.7,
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
          "cacheHitRate": 0.8819685048225517,
          "streamCancellation": true,
          "throughput": {
            "p50": 199,
            "p75": 128,
            "p90": 79,
            "p95": 62,
            "p99": 28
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
          "cacheHitRate": 0.9776713897968347,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 150,
            "p90": 107,
            "p95": 84,
            "p99": 50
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
          "cacheHitRate": 0.960233881570904,
          "streamCancellation": true,
          "throughput": {
            "p50": 191,
            "p75": 122,
            "p90": 84,
            "p95": 64,
            "p99": 43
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
          "cacheHitRate": 0.9394336141782315,
          "streamCancellation": true,
          "throughput": {
            "p50": 196,
            "p75": 137,
            "p90": 100.8,
            "p95": 80,
            "p99": 55.18
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us",
          "tier": null,
          "rates": [
            0.231,
            0.0054,
            0.924
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b04c551c-e098-4fb6-8403-f8032c02dc76",
          "cacheHitRate": 0.9281874630362951,
          "streamCancellation": true,
          "throughput": {
            "p50": 196,
            "p75": 170.5,
            "p90": 109.2,
            "p95": 68.8,
            "p99": 43
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten",
          "tier": null,
          "rates": [
            0.231,
            0.0054,
            0.924
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "b7371050-21e6-47a4-b538-ff56d9aa2eb6",
          "cacheHitRate": 0.9209190148972899,
          "streamCancellation": true,
          "throughput": {
            "p50": 225,
            "p75": 172,
            "p90": 117,
            "p95": 88.2,
            "p99": 49.28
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
          "cacheHitRate": 0.7659896040766725,
          "streamCancellation": false,
          "throughput": {
            "p50": 125,
            "p75": 87,
            "p90": 50,
            "p95": 34,
            "p99": 14.71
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
          "cacheHitRate": 0.9246389202746844,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 116,
            "p90": 82,
            "p95": 65.25,
            "p99": 44.05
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
          "cacheHitRate": 0.3331696530921256,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 79,
            "p90": 50,
            "p95": 46.5,
            "p99": 40
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/fp4",
          "tier": null,
          "rates": [
            0.3,
            0.003,
            0.45
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5aeb824f-5c97-4fc2-8a13-d1ccb8efefa1",
          "cacheHitRate": 0.3717059144420554,
          "streamCancellation": false,
          "throughput": {
            "p50": 142,
            "p75": 115,
            "p90": 88,
            "p95": 70,
            "p99": 46.91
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
          "cacheHitRate": 0.9260876607701898,
          "streamCancellation": true,
          "throughput": {
            "p50": 237,
            "p75": 180,
            "p90": 128,
            "p95": 110,
            "p99": 65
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
          "cacheHitRate": 0.9475174225688783,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 65,
            "p90": 42,
            "p95": 29.05,
            "p99": 16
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
          "cacheHitRate": 0.17758320358866056,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 39,
            "p90": 30,
            "p95": 26,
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
          "cacheHitRate": 0.9618373678275929,
          "streamCancellation": false,
          "throughput": {
            "p50": 178,
            "p75": 109,
            "p90": 65,
            "p95": 47.1,
            "p99": 31.22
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
          "cacheHitRate": 0.9637225370426464,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 148,
            "p90": 102,
            "p95": 79.55,
            "p99": 49.91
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
          "cacheHitRate": 0.823251785410922,
          "streamCancellation": true,
          "throughput": {
            "p50": 219,
            "p75": 152,
            "p90": 103,
            "p95": 81,
            "p99": 43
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
          "cacheHitRate": 0.9353903647493038,
          "streamCancellation": true,
          "throughput": {
            "p50": 187,
            "p75": 146,
            "p90": 100.1,
            "p95": 79,
            "p99": 50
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
          "cacheHitRate": 0.9719446420523496,
          "streamCancellation": true,
          "throughput": {
            "p50": 192,
            "p75": 136,
            "p90": 95,
            "p95": 74,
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
          "cacheHitRate": 0.7121751839725302,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 11,
            "p90": 2,
            "p95": 1,
            "p99": 1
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
          "cacheHitRate": 0.7693053461744151,
          "streamCancellation": true,
          "throughput": {
            "p50": 434,
            "p75": 344.5,
            "p90": 194,
            "p95": 151,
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
          "cacheHitRate": 0.8589729569992706,
          "streamCancellation": true,
          "throughput": {
            "p50": 287,
            "p75": 206.25,
            "p90": 155.7,
            "p95": 120.55,
            "p99": 85.54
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
          "cacheHitRate": 0.8052567476505038,
          "streamCancellation": true,
          "throughput": {
            "p50": 476.5,
            "p75": 400,
            "p90": 259,
            "p95": 171,
            "p99": 122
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
          "cacheHitRate": 0.7645188995863402,
          "streamCancellation": true,
          "throughput": {
            "p50": 314,
            "p75": 225,
            "p90": 174,
            "p95": 149,
            "p99": 82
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
          "cacheHitRate": 0.9453194671728288,
          "streamCancellation": true,
          "throughput": {
            "p50": 680.5,
            "p75": 389,
            "p90": 206,
            "p95": 140,
            "p99": 76.15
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
          "cacheHitRate": 0.9315643324091413,
          "streamCancellation": true,
          "throughput": {
            "p50": 336,
            "p75": 225,
            "p90": 158,
            "p95": 139.4,
            "p99": 105.48
          }
        }
      ]
    },
    {
      "id": "tencent/hy4.1-flash",
      "name": "Hy4.1 flash",
      "rank": 3,
      "volume": "13.9T",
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
          "cacheHitRate": 0.935725475310682,
          "streamCancellation": false,
          "throughput": {
            "p50": 65,
            "p75": 37,
            "p90": 23,
            "p95": 18,
            "p99": 11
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
          "cacheHitRate": 0.6866802021556159,
          "streamCancellation": true,
          "throughput": {
            "p50": 15,
            "p75": 9,
            "p90": 5,
            "p95": 4,
            "p99": 2
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless/int4",
          "tier": null,
          "rates": [
            0.075,
            0.00225,
            0.225
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "d65dbac4-fa6a-4a81-aeb8-25c1716f713c",
          "cacheHitRate": 0.860344098265155,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 13,
            "p90": 6,
            "p95": 4,
            "p99": 2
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
          "cacheHitRate": 0.20032696547089265,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 9,
            "p90": 5,
            "p95": 3,
            "p99": 2
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "rank": 4,
      "volume": "10.4T",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.05,
            0.018,
            0.24
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "e60ec254-043a-4595-845a-8ffaa1de3d9a",
          "cacheHitRate": 0.8336716242976657,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 111,
            "p90": 84,
            "p95": 70,
            "p99": 50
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
          "cacheHitRate": 0.9000780100262727,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 128,
            "p90": 113,
            "p95": 101,
            "p99": 73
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
          "cacheHitRate": 0.8454908246462294,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 131,
            "p90": 112,
            "p95": 98,
            "p99": 72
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
          "cacheHitRate": 0.838058854356695,
          "streamCancellation": true,
          "throughput": {
            "p50": 95,
            "p75": 60,
            "p90": 40,
            "p95": 30,
            "p99": 19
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
          "cacheHitRate": 0.8805175636039987,
          "streamCancellation": false,
          "throughput": {
            "p50": 145,
            "p75": 105,
            "p90": 77,
            "p95": 63,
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
          "cacheHitRate": 0.8540414694752766,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 120,
            "p90": 88,
            "p95": 62,
            "p99": 15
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
          "cacheHitRate": 0.9215709642316567,
          "streamCancellation": true,
          "throughput": {
            "p50": 265,
            "p75": 172,
            "p90": 124,
            "p95": 105.55,
            "p99": 72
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
          "cacheHitRate": 0.7823181975601076,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 107,
            "p90": 86,
            "p95": 77,
            "p99": 63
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
          "cacheHitRate": 0.825346167571561,
          "streamCancellation": true,
          "throughput": {
            "p50": 161,
            "p75": 120,
            "p90": 86,
            "p95": 73,
            "p99": 54.91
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
          "cacheHitRate": 0.8651562067561401,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 95,
            "p90": 76,
            "p95": 67,
            "p99": 50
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
          "cacheHitRate": 0.9352736255894785,
          "streamCancellation": false,
          "throughput": {
            "p50": 110,
            "p75": 85,
            "p90": 67,
            "p95": 59,
            "p99": 45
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
          "cacheHitRate": 0.7401506795123209,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 114,
            "p90": 85,
            "p95": 72,
            "p99": 53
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
          "cacheHitRate": 0.9318419926142181,
          "streamCancellation": true,
          "throughput": {
            "p50": 180,
            "p75": 126,
            "p90": 90,
            "p95": 71,
            "p99": 42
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
          "cacheHitRate": 0.9442130728833648,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 133,
            "p90": 85,
            "p95": 63,
            "p99": 26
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
          "cacheHitRate": 0.7410116987328291,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 112,
            "p90": 90,
            "p95": 79,
            "p99": 65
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
          "cacheHitRate": 0.8386516063074358,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 142,
            "p90": 102,
            "p95": 88,
            "p99": 58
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
          "cacheHitRate": 0.8865657344037574,
          "streamCancellation": true,
          "throughput": {
            "p50": 219,
            "p75": 149,
            "p90": 106,
            "p95": 87,
            "p99": 46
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
          "cacheHitRate": 0.697475027677474,
          "streamCancellation": false,
          "throughput": {
            "p50": 86,
            "p75": 62,
            "p90": 52,
            "p95": 46,
            "p99": 24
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
          "cacheHitRate": 0.504859322170787,
          "streamCancellation": true,
          "throughput": {
            "p50": 278,
            "p75": 213,
            "p90": 153.6,
            "p95": 133.9,
            "p99": 73.86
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
          "cacheHitRate": 0.8957248456694668,
          "streamCancellation": true,
          "throughput": {
            "p50": 342,
            "p75": 250,
            "p90": 181,
            "p95": 132,
            "p99": 57.91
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
          "cacheHitRate": 0.7848921065898458,
          "streamCancellation": false,
          "throughput": {
            "p50": 36,
            "p75": 31,
            "p90": 21.2,
            "p95": 20,
            "p99": 17.32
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
          "cacheHitRate": 0.9263216937898623,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 128,
            "p90": 91,
            "p95": 72,
            "p99": 35.56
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
          "cacheHitRate": 0.8198590417892877,
          "streamCancellation": true,
          "throughput": {
            "p50": 244,
            "p75": 204,
            "p90": 152,
            "p95": 125,
            "p99": 66.98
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
          "cacheHitRate": 0.7562797011889361,
          "streamCancellation": true,
          "throughput": {
            "p50": 176,
            "p75": 140,
            "p90": 114.7,
            "p95": 78.7,
            "p99": 23.74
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
          "cacheHitRate": 0.6574542188182815,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 109,
            "p90": 97,
            "p95": 89,
            "p99": 73.66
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
          "cacheHitRate": 0.9288563800333388,
          "streamCancellation": true,
          "throughput": {
            "p50": 333,
            "p75": 243,
            "p90": 172,
            "p95": 117.55,
            "p99": 44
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
          "cacheHitRate": 0.6100878970488023,
          "streamCancellation": true,
          "throughput": {
            "p50": 159,
            "p75": 142,
            "p90": 122.2,
            "p95": 110.1,
            "p99": 86.32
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
          "cacheHitRate": 0.21708620044055948,
          "streamCancellation": true,
          "throughput": {
            "p50": 158,
            "p75": 120,
            "p90": 96,
            "p95": 84,
            "p99": 64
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
          "cacheHitRate": 0.746198146180434,
          "streamCancellation": true,
          "throughput": {
            "p50": 144,
            "p75": 134,
            "p90": 123.6,
            "p95": 112.9,
            "p99": 78.18
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3-flash",
      "name": "GLM 5.3 Flash",
      "rank": 5,
      "volume": "6.52T",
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
          "cacheHitRate": 0.6036691793995503,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 41,
            "p90": 31,
            "p95": 27,
            "p99": 20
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
          "cacheHitRate": 0.8474292028991824,
          "streamCancellation": true,
          "throughput": {
            "p50": 150,
            "p75": 112,
            "p90": 82,
            "p95": 70,
            "p99": 43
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
          "cacheHitRate": 0.8689851770340171,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 24,
            "p90": 15,
            "p95": 12,
            "p99": 6
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/nvfp4",
          "tier": null,
          "rates": [
            0.065,
            0.064,
            0.24
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "7c22a43e-fac7-4201-bdc2-226a97e8a0d7",
          "cacheHitRate": 0.8123179050050339,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 118,
            "p90": 87.1,
            "p95": 70,
            "p99": 40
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
          "cacheHitRate": 0.8181987947375949,
          "streamCancellation": false,
          "throughput": {
            "p50": 101,
            "p75": 88,
            "p90": 75,
            "p95": 65,
            "p99": 39.12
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
          "cacheHitRate": 0.6670419567972412,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 99,
            "p90": 72,
            "p95": 58,
            "p99": 36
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "331c15cd-a006-437a-b8da-91fdc9c26d29",
          "cacheHitRate": 0.7915642483425089,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 81,
            "p90": 62,
            "p95": 50,
            "p99": 33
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
          "cacheHitRate": 0.758814784671582,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 52,
            "p90": 43,
            "p95": 36,
            "p99": 28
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
          "cacheHitRate": 0.8047079476095154,
          "streamCancellation": false,
          "throughput": {
            "p50": 115,
            "p75": 81,
            "p90": 52,
            "p95": 37,
            "p99": 18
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
          "cacheHitRate": 0.8056871489085177,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 42,
            "p90": 30,
            "p95": 25,
            "p99": 18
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
          "cacheHitRate": 0.8888596587870683,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 106,
            "p90": 74,
            "p95": 56,
            "p99": 26
          }
        },
        {
          "provider": "StreamLake",
          "tag": "streamlake/fp8",
          "tier": null,
          "rates": [
            0.099855,
            0.019971,
            0.33285
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "49ac1aa8-9ae7-4212-b505-ef0e91dfc9d7",
          "cacheHitRate": 0.7667962254499222,
          "streamCancellation": true,
          "throughput": {
            "p50": 70,
            "p75": 58,
            "p90": 48,
            "p95": 41,
            "p99": 28
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/fp4",
          "tier": null,
          "rates": [
            0.1,
            0.018,
            0.34
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "384e78f1-dfc0-48ad-ae3d-f29d7105bb56",
          "cacheHitRate": 0.8524486680963016,
          "streamCancellation": false,
          "throughput": {
            "p50": 156,
            "p75": 110,
            "p90": 83,
            "p95": 71,
            "p99": 49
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
          "cacheHitRate": 0.8734583580726293,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 85.25,
            "p90": 48,
            "p95": 33,
            "p99": 15.53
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
          "cacheHitRate": 0.6832018381893591,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 34,
            "p90": 26,
            "p95": 20,
            "p99": 10
          }
        },
        {
          "provider": "DekaLLM",
          "tag": "dekallm",
          "tier": null,
          "rates": [
            0.1,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ed2af902-42fc-4f3f-9b4e-8bd1e982aa49",
          "cacheHitRate": 0.9164371713774169,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 51,
            "p90": 25,
            "p95": 12.1,
            "p99": 6
          }
        },
        {
          "provider": "Particle AI",
          "tag": "particle-ai/nvfp4/us",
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
          "cacheHitRate": 0.9361265248055413,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 112,
            "p90": 80,
            "p95": 64,
            "p99": 34.91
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
          "cacheHitRate": 0.848383116076501,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 115,
            "p90": 83,
            "p95": 65,
            "p99": 36
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp8",
          "tier": null,
          "rates": [
            0.1155,
            0.0231,
            0.385
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1a652828-0813-4a86-8af1-b13f503b59ce",
          "cacheHitRate": 0.8624559205479019,
          "streamCancellation": true,
          "throughput": {
            "p50": 200,
            "p75": 141,
            "p90": 106,
            "p95": 85,
            "p99": 54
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
          "cacheHitRate": 0.9214025336813019,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 114,
            "p90": 83,
            "p95": 69,
            "p99": 35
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
          "cacheHitRate": 0.8419113061190431,
          "streamCancellation": false,
          "throughput": {
            "p50": 136,
            "p75": 82,
            "p90": 64,
            "p95": 52,
            "p99": 32.94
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
          "cacheHitRate": 0.8903686437280003,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 51,
            "p90": 39,
            "p95": 35,
            "p99": 25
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
          "cacheHitRate": 0.8880119845626075,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 38.75,
            "p90": 29.5,
            "p95": 25,
            "p99": 20.65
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
          "cacheHitRate": 0.7711699875775907,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 84,
            "p90": 64,
            "p95": 53,
            "p99": 26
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
          "cacheHitRate": 0.9446359709946308,
          "streamCancellation": false,
          "throughput": {
            "p50": 165,
            "p75": 118,
            "p90": 81,
            "p95": 62,
            "p99": 31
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
          "cacheHitRate": 0.8838260848904489,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 77,
            "p90": 64,
            "p95": 55,
            "p99": 37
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
          "cacheHitRate": 0.8989859943980683,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 83,
            "p90": 62,
            "p95": 48.4,
            "p99": 27
          }
        },
        {
          "provider": "Ionstream",
          "tag": "ionstream/nvfp4",
          "tier": null,
          "rates": [
            0.14,
            0.05,
            0.25
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "04e6c4a9-e7dc-4cc5-8b51-cdc18f867992",
          "cacheHitRate": 0.9311806572719522,
          "streamCancellation": true,
          "throughput": {
            "p50": 160,
            "p75": 113,
            "p90": 85,
            "p95": 72,
            "p99": 43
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
          "cacheHitRate": 0.8026597142784483,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 31.5,
            "p90": 22,
            "p95": 14.5,
            "p99": 6.85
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
          "cacheHitRate": 0.9729056806827892,
          "streamCancellation": true,
          "throughput": {
            "p50": 234,
            "p75": 186.5,
            "p90": 87.2,
            "p95": 50,
            "p99": 46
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
          "cacheHitRate": 0.6325217761886587,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 30,
            "p90": 22,
            "p95": 18,
            "p99": 12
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
          "cacheHitRate": 0.7592404745942068,
          "streamCancellation": false,
          "throughput": {
            "p50": 167,
            "p75": 111,
            "p90": 70,
            "p95": 48,
            "p99": 24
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
          "cacheHitRate": 0.8850028292403138,
          "streamCancellation": true,
          "throughput": {
            "p50": 114,
            "p75": 83,
            "p90": 56,
            "p95": 35,
            "p99": 15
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
          "cacheHitRate": 0.8616398814070153,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 87,
            "p90": 60,
            "p95": 50,
            "p99": 29.62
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
          "cacheHitRate": 0.6495059389292577,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 135,
            "p90": 103,
            "p95": 84,
            "p99": 54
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
          "cacheHitRate": 0.8878516955852426,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 130,
            "p90": 102,
            "p95": 81,
            "p99": 43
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
          "cacheHitRate": 0.6981675168571932,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 79,
            "p90": 62,
            "p95": 52,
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
          "cacheHitRate": 0.9001143663913297,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 86,
            "p90": 63,
            "p95": 52,
            "p99": 31.1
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
          "cacheHitRate": 0.4152679501336843,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 35,
            "p90": 30,
            "p95": 27,
            "p99": 18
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
          "cacheHitRate": 0.6972749654054335,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 79,
            "p90": 47,
            "p95": 32,
            "p99": 12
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
          "cacheHitRate": 0.8253049896683932,
          "streamCancellation": true,
          "throughput": {
            "p50": 19,
            "p75": 14,
            "p90": 9,
            "p95": 7,
            "p99": 4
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
          "cacheHitRate": 0.22982067693258013,
          "streamCancellation": true,
          "throughput": {
            "p50": 32,
            "p75": 23,
            "p90": 11.6,
            "p95": 10.3,
            "p99": 9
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
          "cacheHitRate": 0.8992277485017546,
          "streamCancellation": true,
          "throughput": {
            "p50": 194,
            "p75": 131,
            "p90": 88,
            "p95": 67,
            "p99": 31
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
          "cacheHitRate": 0.7213512798639817,
          "streamCancellation": true,
          "throughput": {
            "p50": 182,
            "p75": 122,
            "p90": 95,
            "p95": 83,
            "p99": 55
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
          "cacheHitRate": 0.7933511499516662,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 78,
            "p90": 52,
            "p95": 42,
            "p99": 27.72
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
          "cacheHitRate": 0.8585965586233437,
          "streamCancellation": true,
          "throughput": {
            "p50": 256,
            "p75": 165,
            "p90": 114,
            "p95": 79,
            "p99": 42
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
          "cacheHitRate": 0.7291749411733038,
          "streamCancellation": true,
          "throughput": {
            "p50": 348,
            "p75": 242,
            "p90": 174,
            "p95": 141.85,
            "p99": 95
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "rank": 6,
      "volume": "5.2T",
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
          "cacheHitRate": 0.8781257572142092,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 32,
            "p90": 24,
            "p95": 20,
            "p99": 11
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.54,
            0.117,
            8.1
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "9dc2f681-3df0-4f3c-b8f4-5fb564629c5b",
          "cacheHitRate": 0.9513601370519942,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 80,
            "p90": 62,
            "p95": 50,
            "p99": 29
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
          "cacheHitRate": 0.6498707444244841,
          "streamCancellation": false,
          "throughput": {
            "p50": 78,
            "p75": 60,
            "p90": 49,
            "p95": 41.15,
            "p99": 23.83
          }
        },
        {
          "provider": "Thinking Machines",
          "tag": "thinkingmachines/fp4",
          "tier": null,
          "rates": [
            0.65,
            0.08,
            10
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "logs",
          "endpointId": "0614b2fd-2c10-4eb0-82ba-fed39ee89196",
          "cacheHitRate": 0.9393607879645207,
          "streamCancellation": false,
          "throughput": {
            "p50": 87,
            "p75": 72,
            "p90": 66,
            "p95": 58,
            "p99": 40
          }
        },
        {
          "provider": "Ornn",
          "tag": "ornn/mxfp4",
          "tier": null,
          "rates": [
            0.66,
            0.059,
            4.01
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "508fb06d-8c2b-465f-9417-2fc03347d57b",
          "cacheHitRate": 0.6281797575914607,
          "streamCancellation": false,
          "throughput": {
            "p50": 63,
            "p75": 29,
            "p90": 17,
            "p95": 12,
            "p99": 7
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
          "cacheHitRate": 0.9186913833695298,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 61,
            "p90": 45,
            "p95": 38,
            "p99": 23.52
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp8",
          "tier": null,
          "rates": [
            0.909,
            0.113,
            5.912
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "55900d51-3ed1-4f16-b2d6-c0a74c98d37b",
          "cacheHitRate": 0.9292870021183065,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 62,
            "p90": 49,
            "p95": 42,
            "p99": 30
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
          "cacheHitRate": 0.7894050508364362,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 48,
            "p90": 22,
            "p95": 16,
            "p99": 9
          }
        },
        {
          "provider": "Sail Research",
          "tag": "sail-research/fp4/us",
          "tier": null,
          "rates": [
            1.2,
            0.05,
            8.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "c0a8a518-6ee4-4160-9f15-5f7c4dff633f",
          "cacheHitRate": 0.9524470836839583,
          "streamCancellation": true,
          "throughput": {
            "p50": 124,
            "p75": 86.25,
            "p90": 48,
            "p95": 33,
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
          "cacheHitRate": 0.9537135138630038,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 76,
            "p90": 43,
            "p95": 30,
            "p99": 12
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
          "cacheHitRate": 0.8298216489729644,
          "streamCancellation": true,
          "throughput": {
            "p50": 132,
            "p75": 87.75,
            "p90": 34,
            "p95": 22,
            "p99": 13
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
          "cacheHitRate": 0.9605074712738838,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 72,
            "p90": 63,
            "p95": 55,
            "p99": 42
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
          "cacheHitRate": 0.9150005456766164,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 71,
            "p90": 61,
            "p95": 54,
            "p99": 40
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
          "cacheHitRate": 0.9253535081016517,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 68,
            "p90": 53.8,
            "p95": 45,
            "p99": 29.38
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
          "cacheHitRate": 0.9237034765993848,
          "streamCancellation": false,
          "throughput": {
            "p50": 77,
            "p75": 61,
            "p90": 48,
            "p95": 41,
            "p99": 31
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            1.6,
            0.16,
            8
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ebc840ab-8c6a-4b8f-96cd-82b3fb2694c9",
          "cacheHitRate": 0.9398050051674369,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 82,
            "p90": 64,
            "p95": 54,
            "p99": 40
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
          "cacheHitRate": 0.9377695380405029,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 85,
            "p90": 67,
            "p95": 58,
            "p99": 42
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
          "cacheHitRate": 0.9690676844220367,
          "streamCancellation": false,
          "throughput": {
            "p50": 70.5,
            "p75": 61,
            "p90": 50.1,
            "p95": 46,
            "p99": 38.53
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
          "cacheHitRate": 0.9226897974795863,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 45,
            "p90": 35,
            "p95": 28,
            "p99": 16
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
          "cacheHitRate": 0.5742010856322802,
          "streamCancellation": true,
          "throughput": {
            "p50": 34.5,
            "p75": 26.75,
            "p90": 21,
            "p95": 19,
            "p99": 15.74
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
          "cacheHitRate": 0.9469903568756024,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 82,
            "p90": 63,
            "p95": 50,
            "p99": 33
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
          "cacheHitRate": 0.9330769835255885,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 65,
            "p90": 52,
            "p95": 43,
            "p99": 33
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
          "cacheHitRate": 0.9451459058837022,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 94,
            "p90": 54,
            "p95": 43,
            "p99": 21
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
          "cacheHitRate": 0.9190059459260996,
          "streamCancellation": false,
          "throughput": {
            "p50": 62,
            "p75": 49,
            "p90": 34,
            "p95": 21,
            "p99": 8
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
          "cacheHitRate": 0.8884765191912484,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 47.5,
            "p90": 31.4,
            "p95": 26,
            "p99": 16.72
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
          "cacheHitRate": 0.9498303405250348,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 82,
            "p90": 66,
            "p95": 57,
            "p99": 43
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
          "cacheHitRate": 0.7949318915409496,
          "streamCancellation": true,
          "throughput": {
            "p50": 104.5,
            "p75": 48,
            "p90": 23.3,
            "p95": 17,
            "p99": 10.66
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
          "cacheHitRate": 0.919414789964108,
          "streamCancellation": false,
          "throughput": {
            "p50": 58,
            "p75": 49,
            "p90": 39,
            "p95": 32,
            "p99": 22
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
          "cacheHitRate": 0.8672439518163093,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 72,
            "p90": 41.9,
            "p95": 29,
            "p99": 13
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
          "cacheHitRate": 0.9397415508514334,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 85,
            "p90": 63,
            "p95": 52,
            "p99": 38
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
          "cacheHitRate": 0.8485474017122971,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 71,
            "p90": 42,
            "p95": 28.25,
            "p99": 13.45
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
          "cacheHitRate": 0.8222806646946801,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 65,
            "p90": 53,
            "p95": 48,
            "p99": 25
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
          "cacheHitRate": 0.9369495593289336,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 33,
            "p90": 22,
            "p95": 19,
            "p99": 14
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
          "cacheHitRate": 0.874816499645981,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 26,
            "p90": 20,
            "p95": 17,
            "p99": 11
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
          "cacheHitRate": 0.9506818366763916,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 96,
            "p90": 78,
            "p95": 68,
            "p99": 46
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
          "cacheHitRate": 0.945659492782051,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 97,
            "p90": 79,
            "p95": 69,
            "p99": 49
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
          "cacheHitRate": 0.8020004657034933,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 84,
            "p90": 58.4,
            "p95": 41.7,
            "p99": 24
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
          "cacheHitRate": 0.9530883447781348,
          "streamCancellation": false,
          "throughput": {
            "p50": 48,
            "p75": 37,
            "p90": 27,
            "p95": 20,
            "p99": 7.94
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
          "cacheHitRate": 0.9671842253021775,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 112,
            "p90": 89,
            "p95": 74,
            "p99": 48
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
          "cacheHitRate": 0.8554599406967752,
          "streamCancellation": true,
          "throughput": {
            "p50": 144.5,
            "p75": 113,
            "p90": 79,
            "p95": 42.15,
            "p99": 26.43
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
          "cacheHitRate": 0.19086164660773244,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 48,
            "p90": 34,
            "p95": 21,
            "p99": 2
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
          "cacheHitRate": 0.9531325780764761,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 125,
            "p90": 101,
            "p95": 85.85,
            "p99": 50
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
          "cacheHitRate": 0.9398829536016635,
          "streamCancellation": false,
          "throughput": {
            "p50": 139,
            "p75": 97,
            "p90": 68,
            "p95": 57,
            "p99": 36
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
          "cacheHitRate": 0.8114890136318894,
          "streamCancellation": true,
          "throughput": {
            "p50": 100,
            "p75": 73,
            "p90": 52,
            "p95": 40,
            "p99": 24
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
          "cacheHitRate": 0.9925082758865887,
          "streamCancellation": false,
          "throughput": {
            "p50": 107,
            "p75": 83,
            "p90": 64,
            "p95": 53,
            "p99": 30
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
          "cacheHitRate": 0.968321513002364,
          "streamCancellation": false,
          "throughput": {
            "p50": 64.5,
            "p75": 40,
            "p90": 27,
            "p95": 18.25,
            "p99": 8.7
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
          "cacheHitRate": 0.5490654205607477,
          "streamCancellation": true,
          "throughput": {
            "p50": 224,
            "p75": 159,
            "p90": 119,
            "p95": 102,
            "p99": 63.65
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl:free",
      "name": "Nemotron 3.5 Super VL (free)",
      "rank": 7,
      "volume": "3.56T",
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
          "cacheHitRate": 0.8516143258885058,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 48,
            "p90": 35,
            "p95": 27,
            "p99": 13.91
          }
        }
      ]
    },
    {
      "id": "tencent/hy4-flash",
      "name": "Hy4 flash",
      "rank": 8,
      "volume": "3.48T",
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "2b68ff72-a5cb-490f-b412-d3cc290e0251",
          "cacheHitRate": 0.8285968071863201,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 82,
            "p90": 55,
            "p95": 49,
            "p99": 31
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
          "cacheHitRate": 0.09780714628189072,
          "streamCancellation": true,
          "throughput": {
            "p50": 38.5,
            "p75": 27,
            "p90": 21,
            "p95": 19,
            "p99": 9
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
          "cacheHitRate": 0.9147882808886026,
          "streamCancellation": false,
          "throughput": {
            "p50": 55,
            "p75": 35,
            "p90": 22,
            "p95": 16,
            "p99": 9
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "1a4770db-a3a3-4d0e-813c-b5629907b015",
          "cacheHitRate": 0.5563620046985949,
          "streamCancellation": true,
          "throughput": {
            "p50": 118,
            "p75": 89,
            "p90": 49.1,
            "p95": 17.05,
            "p99": 7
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
          "cacheHitRate": 0.8870839646864987,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 54,
            "p90": 35,
            "p95": 25,
            "p99": 15
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-5-flash",
      "name": "Mistral 5 Flash",
      "rank": 9,
      "volume": "3.12T",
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
          "cacheHitRate": 0.8344079820801878,
          "streamCancellation": false,
          "throughput": {
            "p50": 168,
            "p75": 141,
            "p90": 107,
            "p95": 87,
            "p99": 53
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
          "cacheHitRate": 0.9054089946862544,
          "streamCancellation": false,
          "throughput": {
            "p50": 156,
            "p75": 121,
            "p90": 84,
            "p95": 63,
            "p99": 32.91
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3.1-flash",
      "name": "MiniMax M3.1 Flash",
      "rank": 10,
      "volume": "2.46T",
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
          "cacheHitRate": 0.7887161192888963,
          "streamCancellation": true,
          "throughput": {
            "p50": 16,
            "p75": 9,
            "p90": 4,
            "p95": 3,
            "p99": 2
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
          "cacheHitRate": 0.9133052911384644,
          "streamCancellation": true,
          "throughput": {
            "p50": 260,
            "p75": 214,
            "p90": 158,
            "p95": 114,
            "p99": 46
          }
        },
        {
          "provider": "Doubleword",
          "tag": "doubleword/nvfp4",
          "tier": null,
          "rates": [
            0.11,
            0.011,
            0.48
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "91436691-a227-435b-8af4-2d1484cf7952",
          "cacheHitRate": 0.9025099869331218,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 114,
            "p90": 95,
            "p95": 84,
            "p99": 64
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
          "cacheHitRate": 0.7679335809533491,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 85,
            "p90": 44,
            "p95": 25,
            "p99": 8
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
          "cacheHitRate": 0.38392900721020523,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 65,
            "p90": 54,
            "p95": 47,
            "p99": 29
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
          "cacheHitRate": 0.9399823613931476,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 99,
            "p90": 55,
            "p95": 33,
            "p99": 12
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
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "3d61bda3-5251-4a1c-9605-3979447cbbc0",
          "cacheHitRate": 0.6051798858282472,
          "streamCancellation": false,
          "throughput": {
            "p50": 127.5,
            "p75": 85,
            "p90": 51,
            "p95": 40,
            "p99": 11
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
          "cacheHitRate": 0.9189886263006373,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 121,
            "p90": 95,
            "p95": 72,
            "p99": 38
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
          "cacheHitRate": 0.15060939201292542,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 53,
            "p90": 46,
            "p95": 45,
            "p99": 44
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
          "cacheHitRate": 0.822700837411918,
          "streamCancellation": true,
          "throughput": {
            "p50": 120,
            "p75": 79,
            "p90": 32.9,
            "p95": 19,
            "p99": 7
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
          "cacheHitRate": 0.8856497724175139,
          "streamCancellation": false,
          "throughput": {
            "p50": 100,
            "p75": 68,
            "p90": 46,
            "p95": 37,
            "p99": 23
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
      "id": "z-ai/glm-5.3",
      "name": "GLM 5.3",
      "rank": 11,
      "volume": "2.4T",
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
          "cacheHitRate": 0.6952900558313084,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 56,
            "p90": 50,
            "p95": 44,
            "p99": 27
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
          "cacheHitRate": 0.7704308915451019,
          "streamCancellation": true,
          "throughput": {
            "p50": 125,
            "p75": 102,
            "p90": 78,
            "p95": 69,
            "p99": 49.2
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
          "cacheHitRate": 0.6389778392041482,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 52,
            "p90": 44,
            "p95": 39,
            "p99": 20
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
          "cacheHitRate": 0.7746134383029586,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 36,
            "p90": 27,
            "p95": 22,
            "p99": 13.84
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
          "cacheHitRate": 0.6888329417462586,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 42,
            "p90": 31,
            "p95": 25,
            "p99": 16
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
          "cacheHitRate": 0.763421797169068,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 59,
            "p90": 49,
            "p95": 45,
            "p99": 33.91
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
          "cacheHitRate": 0.831681103104827,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 47,
            "p90": 36,
            "p95": 32,
            "p99": 15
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
          "cacheHitRate": 0.90866091387967,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 69,
            "p90": 61,
            "p95": 56,
            "p99": 44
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
          "cacheHitRate": 0.8727449033021435,
          "streamCancellation": false,
          "throughput": {
            "p50": 64,
            "p75": 53,
            "p90": 46,
            "p95": 42,
            "p99": 34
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
          "cacheHitRate": 0.8831361259403605,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 100,
            "p90": 84,
            "p95": 72,
            "p99": 37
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
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "c7b3d21f-8b3b-41a0-b6a4-8e39d2fe0ea2",
          "cacheHitRate": 0.5483279196684724,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 62,
            "p90": 30,
            "p95": 22,
            "p99": 14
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
          "cacheHitRate": 0.4733492043302161,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 54,
            "p90": 25,
            "p95": 19,
            "p99": 13
          }
        },
        {
          "provider": "Decart",
          "tag": "decart/fp4",
          "tier": null,
          "rates": [
            0.56,
            0.1,
            1.78
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "4d67d501-6f88-4519-b572-320d1e451f9d",
          "cacheHitRate": 0.9428740181768364,
          "streamCancellation": false,
          "throughput": {
            "p50": 137,
            "p75": 110,
            "p90": 84,
            "p95": 71,
            "p99": 45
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
          "cacheHitRate": 0.8029612615632113,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 63,
            "p90": 56,
            "p95": 48.8,
            "p99": 21.9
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
          "cacheHitRate": 0.9220464998420101,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 84,
            "p90": 63.4,
            "p95": 53,
            "p99": 30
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
          "cacheHitRate": 0.7902492733429294,
          "streamCancellation": false,
          "throughput": {
            "p50": 90,
            "p75": 70,
            "p90": 58,
            "p95": 51,
            "p99": 42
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
          "cacheHitRate": 0.882624945775968,
          "streamCancellation": false,
          "throughput": {
            "p50": 102,
            "p75": 87,
            "p90": 72,
            "p95": 57,
            "p99": 30.22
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
          "cacheHitRate": 0.6773008425478246,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 24,
            "p90": 21,
            "p95": 20,
            "p99": 16.97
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
          "cacheHitRate": 0.5976087854455245,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 51,
            "p90": 46,
            "p95": 44,
            "p99": 32.91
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
          "cacheHitRate": 0.741424849023044,
          "streamCancellation": true,
          "throughput": {
            "p50": 78,
            "p75": 64,
            "p90": 54,
            "p95": 49,
            "p99": 34.57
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
          "cacheHitRate": 0.8604611835912694,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 106,
            "p90": 93,
            "p95": 86,
            "p99": 73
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
          "cacheHitRate": 0.8052571263319543,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 51,
            "p90": 43,
            "p95": 39,
            "p99": 26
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
          "cacheHitRate": 0.685329243549161,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 108,
            "p90": 91,
            "p95": 80,
            "p99": 54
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
          "cacheHitRate": 0.36065704444215996,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 104,
            "p90": 79,
            "p95": 20.5,
            "p99": 8.9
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
          "cacheHitRate": 0.7918771653886991,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 100,
            "p90": 87,
            "p95": 67,
            "p99": 11.71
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
          "cacheHitRate": 0.4193961489207056,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 36.75,
            "p90": 28,
            "p95": 23.35,
            "p99": 3.14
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
          "cacheHitRate": 0.25087506380082797,
          "streamCancellation": false,
          "throughput": {
            "p50": 79,
            "p75": 64,
            "p90": 51,
            "p95": 39,
            "p99": 17.71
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
          "cacheHitRate": 0.7441122393707515,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 36,
            "p90": 28,
            "p95": 21,
            "p99": 10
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
          "cacheHitRate": 0.7997206506354743,
          "streamCancellation": true,
          "throughput": {
            "p50": 92,
            "p75": 78,
            "p90": 63,
            "p95": 46,
            "p99": 13.6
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
          "cacheHitRate": 0.7780648658922934,
          "streamCancellation": false,
          "throughput": {
            "p50": 80,
            "p75": 54.5,
            "p90": 42.2,
            "p95": 41,
            "p99": 28.27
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
          "cacheHitRate": 0.45151362763987846,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 83,
            "p90": 69.2,
            "p95": 61.6,
            "p99": 49.36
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
          "cacheHitRate": 0.5909897093932658,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 110,
            "p90": 93,
            "p95": 83,
            "p99": 48.91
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
          "cacheHitRate": 0.9285606535500613,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 100,
            "p90": 87,
            "p95": 78,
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
          "cacheHitRate": 0.6557551655143088,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 79,
            "p90": 68.8,
            "p95": 64,
            "p99": 57.64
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
          "cacheHitRate": 0.6500535580759994,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 107,
            "p90": 91,
            "p95": 80,
            "p99": 58.04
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
          "cacheHitRate": 0.9092180285558693,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 65,
            "p90": 44,
            "p95": 32.25,
            "p99": 22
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
          "cacheHitRate": 0.8725514276941971,
          "streamCancellation": false,
          "throughput": {
            "p50": 139,
            "p75": 90,
            "p90": 64,
            "p95": 53.75,
            "p99": 38.41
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
          "cacheHitRate": 0.7907664863122975,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 81,
            "p90": 64.5,
            "p95": 45.25,
            "p99": 17.2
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
          "cacheHitRate": 0.8706961171758772,
          "streamCancellation": false,
          "throughput": {
            "p50": 122,
            "p75": 90,
            "p90": 65.5,
            "p95": 56.25,
            "p99": 35.95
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
          "cacheHitRate": 0.7826340773969551,
          "streamCancellation": false,
          "throughput": {
            "p50": 61,
            "p75": 42,
            "p90": 32,
            "p95": 28,
            "p99": 21.42
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4/us",
          "tier": null,
          "rates": [
            1.82,
            0.182,
            5.72
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "5e1c1e2e-7a35-4a5a-b406-0a68a100a4b8",
          "cacheHitRate": 0.9410457300828027,
          "streamCancellation": true,
          "throughput": {
            "p50": 127,
            "p75": 80,
            "p90": 55.2,
            "p95": 42,
            "p99": 23
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            1.82,
            0.182,
            5.72
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "98b6133d-ac3d-4d5c-856f-593d9d5fbaa0",
          "cacheHitRate": 0.9832089777199572,
          "streamCancellation": true,
          "throughput": {
            "p50": 111.5,
            "p75": 70.75,
            "p90": 43,
            "p95": 31,
            "p99": 16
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
          "cacheHitRate": 0.7668465521371421,
          "streamCancellation": true,
          "throughput": {
            "p50": 190,
            "p75": 140.75,
            "p90": 105.8,
            "p95": 92.95,
            "p99": 61.37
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
          "cacheHitRate": 0.8201874117177289,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 119,
            "p90": 81,
            "p95": 57.8,
            "p99": 7.16
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/us/fast",
          "tier": "priority",
          "rates": [
            2.73,
            0.273,
            8.58
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a8f798b5-02d2-4271-81cf-d44b073aeab0",
          "cacheHitRate": 0.9462924083679443,
          "streamCancellation": true,
          "throughput": {
            "p50": 233,
            "p75": 167,
            "p90": 87.6,
            "p95": 52.8,
            "p99": 17
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fast",
          "tier": "priority",
          "rates": [
            2.73,
            0.273,
            8.58
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1d1b0387-30bf-4b5a-a438-c232ebfc6b2c",
          "cacheHitRate": 0.9140822802616189,
          "streamCancellation": true,
          "throughput": {
            "p50": 207.5,
            "p75": 145.5,
            "p90": 91.5,
            "p95": 39.85,
            "p99": 20.79
          }
        }
      ]
    },
    {
      "id": "qwen/qwen4-35b-a3b",
      "name": "Qwen4 35B A3B",
      "rank": 12,
      "volume": "2.13T",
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "4b3cff29-3fdb-48e6-802d-04ed4bf8e0ec",
          "cacheHitRate": 0,
          "streamCancellation": true,
          "throughput": {
            "p50": 113,
            "p75": 84,
            "p90": 60,
            "p95": 43.55,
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
          "cacheHitRate": 0.5257952548940746,
          "streamCancellation": false,
          "throughput": {
            "p50": 105,
            "p75": 75,
            "p90": 52,
            "p95": 39,
            "p99": 19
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
          "cacheHitRate": 0.7584643847210204,
          "streamCancellation": true,
          "throughput": {
            "p50": 165,
            "p75": 138,
            "p90": 113,
            "p95": 97,
            "p99": 60.91
          }
        },
        {
          "provider": "Io Net",
          "tag": "io-net/fp8",
          "tier": null,
          "rates": [
            0.03,
            0.0015,
            0.18
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3cb24ce7-74a1-4b71-966f-1124ed9941c9",
          "cacheHitRate": 0.6609683131597021,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 71,
            "p90": 54,
            "p95": 44,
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
          "cacheHitRate": 0.795510031237972,
          "streamCancellation": false,
          "throughput": {
            "p50": 270,
            "p75": 201,
            "p90": 154,
            "p95": 123,
            "p99": 73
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
          "cacheHitRate": 0.942962834530504,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 108,
            "p90": 72,
            "p95": 46,
            "p99": 27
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
          "cacheHitRate": 0.4147118939134149,
          "streamCancellation": true,
          "throughput": {
            "p50": 77,
            "p75": 54,
            "p90": 35,
            "p95": 24,
            "p99": 10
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
          "cacheHitRate": 0.7431309593423767,
          "streamCancellation": false,
          "throughput": {
            "p50": 165,
            "p75": 131,
            "p90": 98,
            "p95": 74.55,
            "p99": 12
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
          "cacheHitRate": 0.8315756607782961,
          "streamCancellation": true,
          "throughput": {
            "p50": 189,
            "p75": 146,
            "p90": 113,
            "p95": 98.55,
            "p99": 66
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld/us",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "0e2e9943-d4af-46d2-b633-16938b30126c",
          "cacheHitRate": 0.9738297893127469,
          "streamCancellation": false,
          "throughput": {
            "p50": 213,
            "p75": 158,
            "p90": 109,
            "p95": 85,
            "p99": 51
          }
        },
        {
          "provider": "DeepInfra",
          "tag": "deepinfra/fp4",
          "tier": null,
          "rates": [
            0.06,
            0.003,
            0.36
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "e827a3d3-d7e1-4c7c-8e67-6a698ddfa8ff",
          "cacheHitRate": 0.8069697513477919,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 145,
            "p90": 112,
            "p95": 94,
            "p99": 60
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8a740586-fe1a-4ac8-8892-d03b96503ac8",
          "cacheHitRate": 0.9270116291315095,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 132,
            "p90": 101,
            "p95": 85,
            "p99": 57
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
          "cacheHitRate": 0.8686164209732103,
          "streamCancellation": false,
          "throughput": {
            "p50": 261,
            "p75": 184,
            "p90": 131,
            "p95": 110,
            "p99": 78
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "452bc4e8-f33c-407e-a162-20523f680ff7",
          "cacheHitRate": 0.84403453459482,
          "streamCancellation": true,
          "throughput": {
            "p50": 156,
            "p75": 136,
            "p90": 115,
            "p95": 103,
            "p99": 84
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
          "cacheHitRate": 0.024923140237927962,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 84,
            "p90": 68,
            "p95": 59,
            "p99": 24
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
          "cacheHitRate": 0.9276134220118536,
          "streamCancellation": false,
          "throughput": {
            "p50": 82,
            "p75": 64,
            "p90": 47,
            "p95": 33,
            "p99": 20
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
          "cacheHitRate": 0.8206449126799196,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 36.5,
            "p90": 24,
            "p95": 16.9,
            "p99": 7.36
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
          "cacheHitRate": 0.3415198504083076,
          "streamCancellation": false,
          "throughput": {
            "p50": 212,
            "p75": 157.5,
            "p90": 111,
            "p95": 91.55,
            "p99": 83
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash",
      "name": "DeepSeek V4 Flash 0423",
      "rank": 13,
      "volume": "1.81T",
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
          "cacheHitRate": 0.6085368510706233,
          "streamCancellation": true,
          "throughput": {
            "p50": 98,
            "p75": 73,
            "p90": 54,
            "p95": 44,
            "p99": 27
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
          "cacheHitRate": 0.7375098782339373,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 63,
            "p90": 46,
            "p95": 38,
            "p99": 29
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
          "cacheHitRate": 0.6561125686888312,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 89,
            "p90": 61,
            "p95": 48,
            "p99": 27.91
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
          "cacheHitRate": 0.7810549814777102,
          "streamCancellation": true,
          "throughput": {
            "p50": 141,
            "p75": 110,
            "p90": 85,
            "p95": 72,
            "p99": 49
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
          "cacheHitRate": 0.4495973918706378,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 32.25,
            "p90": 27,
            "p95": 23,
            "p99": 16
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
          "cacheHitRate": 0.8037724960826825,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 106.75,
            "p90": 81,
            "p95": 67,
            "p99": 43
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
          "cacheHitRate": 0.3117839312041969,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 74,
            "p90": 55,
            "p95": 44,
            "p99": 25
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
          "cacheHitRate": 0.732867396729521,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 78,
            "p90": 60,
            "p95": 47,
            "p99": 24.7
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash 0731",
      "rank": 14,
      "volume": "1.62T",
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
          "cacheHitRate": 0.8151776655080438,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 142,
            "p90": 114,
            "p95": 97,
            "p99": 61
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
          "cacheHitRate": 0.39158513886005725,
          "streamCancellation": true,
          "throughput": {
            "p50": 119,
            "p75": 99,
            "p90": 79,
            "p95": 67,
            "p99": 43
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
          "cacheHitRate": 0.7593570295402121,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 122,
            "p90": 94,
            "p95": 79,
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
          "cacheHitRate": 0.6992016959407609,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 134,
            "p90": 109,
            "p95": 91,
            "p99": 61.91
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
          "cacheHitRate": 0.7513571128461336,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 131,
            "p90": 101,
            "p95": 84,
            "p99": 52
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
          "cacheHitRate": 0.852793583463319,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 44,
            "p90": 31,
            "p95": 24,
            "p99": 16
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
          "cacheHitRate": 0.7508650690056449,
          "streamCancellation": false,
          "throughput": {
            "p50": 99,
            "p75": 77,
            "p90": 55,
            "p95": 41,
            "p99": 25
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
          "cacheHitRate": 0.6919062419158436,
          "streamCancellation": true,
          "throughput": {
            "p50": 155,
            "p75": 122,
            "p90": 93,
            "p95": 80,
            "p99": 56
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/fast",
          "tier": null,
          "rates": [
            0.13,
            0.125,
            0.23
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "4d5286fc-8f37-40c2-a518-e1ae100d45fc",
          "cacheHitRate": 0.694328101924441,
          "streamCancellation": true,
          "throughput": {
            "p50": 162,
            "p75": 132.75,
            "p90": 106,
            "p95": 91,
            "p99": 60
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
          "cacheHitRate": 0.6766975647725247,
          "streamCancellation": true,
          "throughput": {
            "p50": 297,
            "p75": 236,
            "p90": 183,
            "p95": 152,
            "p99": 105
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
          "cacheHitRate": 0.6428580689448532,
          "streamCancellation": true,
          "throughput": {
            "p50": 274,
            "p75": 203,
            "p90": 143.2,
            "p95": 112,
            "p99": 73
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
          "cacheHitRate": 0.4931525671955532,
          "streamCancellation": true,
          "throughput": {
            "p50": 167,
            "p75": 124,
            "p90": 92,
            "p95": 74,
            "p99": 50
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
          "cacheHitRate": 0.6718022829857125,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 142,
            "p90": 109,
            "p95": 86,
            "p99": 51.68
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
          "cacheHitRate": 0.29455163643326826,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 34,
            "p90": 24,
            "p95": 18,
            "p99": 10.88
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
          "cacheHitRate": 0.314351823101667,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 33.5,
            "p90": 22,
            "p95": 17,
            "p99": 10.06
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
          "status": 0,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "e48f3cc5-cecd-4095-99e2-297f51f36d7b",
          "cacheHitRate": 0.49329692355961674,
          "streamCancellation": false,
          "throughput": {
            "p50": 20,
            "p75": 18,
            "p90": 16,
            "p95": 14,
            "p99": 10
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
          "cacheHitRate": 0.9772332468202151,
          "streamCancellation": false,
          "throughput": {
            "p50": 102,
            "p75": 76,
            "p90": 57,
            "p95": 45,
            "p99": 29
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
          "cacheHitRate": 0.7095317876200161,
          "streamCancellation": false,
          "throughput": {
            "p50": 151,
            "p75": 98,
            "p90": 61,
            "p95": 44.25,
            "p99": 34.25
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
      "id": "mistralai/mistral-5-nano",
      "name": "Mistral 5 Nano",
      "rank": 15,
      "volume": "1.46T",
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
          "cacheHitRate": 0.9176137916401681,
          "streamCancellation": false,
          "throughput": {
            "p50": 189,
            "p75": 155,
            "p90": 120,
            "p95": 96,
            "p99": 52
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
          "cacheHitRate": 0.9159195810681398,
          "streamCancellation": false,
          "throughput": {
            "p50": 226,
            "p75": 169,
            "p90": 116,
            "p95": 86,
            "p99": 42.91
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-flash",
      "name": "MiMo-V2.6-Flash",
      "rank": 16,
      "volume": "1.19T",
      "endpoints": [
        {
          "provider": "Venice",
          "tag": "venice/fp8",
          "tier": null,
          "rates": [
            0.14,
            0.0028,
            0.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "5a4f83c9-eb01-4268-a607-eaf6d5ce435a",
          "cacheHitRate": 0.8807007670826061,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 75,
            "p90": 45,
            "p95": 33,
            "p99": 19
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "8f1a1d4b-adc8-465f-860a-4dc2aad88765",
          "cacheHitRate": 0.7732533456728282,
          "streamCancellation": true,
          "throughput": {
            "p50": 69,
            "p75": 35,
            "p90": 17,
            "p95": 11,
            "p99": 5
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
          "cacheHitRate": 0.9067557176162563,
          "streamCancellation": false,
          "throughput": {
            "p50": 34,
            "p75": 25,
            "p90": 20,
            "p95": 17,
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
          "cacheHitRate": 0.24173713074286077,
          "streamCancellation": true,
          "throughput": {
            "p50": 168,
            "p75": 112.25,
            "p90": 60.9,
            "p95": 47.45,
            "p99": 27.29
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.4",
      "name": "GLM 5.4",
      "rank": 17,
      "volume": "1.05T",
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
          "cacheHitRate": 0.9048486177405787,
          "streamCancellation": false,
          "throughput": {
            "p50": 174,
            "p75": 92,
            "p90": 56,
            "p95": 53,
            "p99": 45.94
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
          "cacheHitRate": 0.7042504524721758,
          "streamCancellation": true,
          "throughput": {
            "p50": 128.5,
            "p75": 102,
            "p90": 84.1,
            "p95": 75.55,
            "p99": 47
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
          "cacheHitRate": 0.6010235075945054,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 100,
            "p90": 77,
            "p95": 64,
            "p99": 39.31
          }
        },
        {
          "provider": "Ornn",
          "tag": "ornn/fp8",
          "tier": null,
          "rates": [
            1,
            0.22,
            3.5
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "efe84979-7726-4d31-9b13-de0973c5d6ff",
          "cacheHitRate": 0.9842715380310956,
          "streamCancellation": false,
          "throughput": {
            "p50": 83,
            "p75": 41,
            "p90": 25,
            "p95": 19,
            "p99": 8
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
          "cacheHitRate": 0.9419997582457028,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 83,
            "p90": 57,
            "p95": 41,
            "p99": 12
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
          "cacheHitRate": 0.08678111972746425,
          "streamCancellation": false,
          "throughput": {
            "p50": 48,
            "p75": 35,
            "p90": 17,
            "p95": 14,
            "p99": 6
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/nvfp4",
          "tier": null,
          "rates": [
            1.12,
            0.18,
            4.4
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "6ccf0d6c-559f-4813-aba5-0fbd46b73809",
          "cacheHitRate": 0.9004439360188621,
          "streamCancellation": true,
          "throughput": {
            "p50": 205,
            "p75": 151,
            "p90": 119.2,
            "p95": 98,
            "p99": 62.32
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
          "cacheHitRate": 0.970720214012822,
          "streamCancellation": true,
          "throughput": {
            "p50": 103,
            "p75": 85,
            "p90": 69.2,
            "p95": 57,
            "p99": 37
          }
        },
        {
          "provider": "Nex AGI",
          "tag": "nex-agi/mxfp8",
          "tier": null,
          "rates": [
            1.19,
            0.221,
            3.74
          ],
          "status": 0,
          "quantization": "mxfp8",
          "privacy": "logs",
          "endpointId": "01f7f010-8db0-4951-a413-220b307d0b75",
          "cacheHitRate": 0.4580265313048739,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 61,
            "p90": 48,
            "p95": 34,
            "p99": 4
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
          "cacheHitRate": 0.7291922775654741,
          "streamCancellation": true,
          "throughput": {
            "p50": 184,
            "p75": 148.25,
            "p90": 117,
            "p95": 94,
            "p99": 53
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
          "cacheHitRate": 0.9438641662404279,
          "streamCancellation": true,
          "throughput": {
            "p50": 165.5,
            "p75": 107,
            "p90": 67.6,
            "p95": 44.15,
            "p99": 20.83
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
          "cacheHitRate": 0.8959939708947723,
          "streamCancellation": true,
          "throughput": {
            "p50": 215,
            "p75": 182,
            "p90": 144,
            "p95": 115,
            "p99": 41.61
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            1.2,
            0.22,
            4
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "1b090964-8d59-49ef-b067-a7596f4e81e1",
          "cacheHitRate": 0.8749054094068877,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 84,
            "p90": 63,
            "p95": 52,
            "p99": 33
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
          "cacheHitRate": 0.9636670928714867,
          "streamCancellation": false,
          "throughput": {
            "p50": 160,
            "p75": 102,
            "p90": 72,
            "p95": 47,
            "p99": 28.42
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
          "cacheHitRate": 0.7965026554070241,
          "streamCancellation": false,
          "throughput": {
            "p50": 275,
            "p75": 223,
            "p90": 177,
            "p95": 145,
            "p99": 89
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
          "cacheHitRate": 0.9643744854108549,
          "streamCancellation": false,
          "throughput": {
            "p50": 150.5,
            "p75": 104,
            "p90": 74,
            "p95": 59,
            "p99": 27.09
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
          "cacheHitRate": 0.8206609734678578,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 75.5,
            "p90": 50,
            "p95": 26.1,
            "p99": 14.62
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
          "cacheHitRate": 0.9632967149432148,
          "streamCancellation": false,
          "throughput": {
            "p50": 69,
            "p75": 55,
            "p90": 38,
            "p95": 29,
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
          "cacheHitRate": 0.8105115546404791,
          "streamCancellation": false,
          "throughput": {
            "p50": 116,
            "p75": 87,
            "p90": 63,
            "p95": 48,
            "p99": 23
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
          "cacheHitRate": 0.8485907783117531,
          "streamCancellation": true,
          "throughput": {
            "p50": 394,
            "p75": 291,
            "p90": 205,
            "p95": 156,
            "p99": 82.91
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
          "cacheHitRate": 0.6941247228317328,
          "streamCancellation": true,
          "throughput": {
            "p50": 129,
            "p75": 104,
            "p90": 62,
            "p95": 46,
            "p99": 31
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
          "cacheHitRate": 0.8739657295569532,
          "streamCancellation": true,
          "throughput": {
            "p50": 82,
            "p75": 68,
            "p90": 57,
            "p95": 49,
            "p99": 34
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
          "cacheHitRate": 0.911344470642038,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 54,
            "p90": 38,
            "p95": 29,
            "p99": 19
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
          "cacheHitRate": 0.781856700953085,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 59,
            "p90": 41.6,
            "p95": 28.15,
            "p99": 11.66
          },
          "write": 1.925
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
          "cacheHitRate": 0.6805934910879283,
          "streamCancellation": false,
          "throughput": {
            "p50": 40,
            "p75": 17,
            "p90": 9,
            "p95": 6,
            "p99": 4
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fast",
          "tier": "priority",
          "rates": [
            2.8,
            0.36,
            8.8
          ],
          "status": 0,
          "quantization": "nvfp4",
          "privacy": "private",
          "endpointId": "99de9fb0-f5a4-4feb-8c98-1c845474fa19",
          "cacheHitRate": 0.15254919360663688,
          "streamCancellation": true,
          "throughput": {
            "p50": 223,
            "p75": 173,
            "p90": 103,
            "p95": 79,
            "p99": 51
          }
        }
      ]
    },
    {
      "id": "xiaomi/mimo-v2.6-pro",
      "name": "MiMo-V2.6-Pro",
      "rank": 18,
      "volume": "702B",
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
          "cacheHitRate": 0.7808669102626221,
          "streamCancellation": false,
          "throughput": {
            "p50": 73,
            "p75": 59,
            "p90": 46,
            "p95": 38,
            "p99": 23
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
          "cacheHitRate": 0.6486429422387384,
          "streamCancellation": true,
          "throughput": {
            "p50": 64,
            "p75": 47,
            "p90": 28.7,
            "p95": 21,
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
          "cacheHitRate": 0.9177065515448504,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 39,
            "p90": 31,
            "p95": 26,
            "p99": 18
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/fp8",
          "tier": null,
          "rates": [
            2.64,
            0.024,
            5.28
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "88c54a5a-ef06-404a-9445-9f998779850e",
          "cacheHitRate": 0.7873427198309937,
          "streamCancellation": false,
          "throughput": {
            "p50": 219,
            "p75": 172,
            "p90": 132,
            "p95": 104,
            "p99": 53.91
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-31b-it",
      "name": "Gemma 4 31B",
      "rank": 19,
      "volume": "701B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.049,
            0.025,
            0.082
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "ea26af86-c836-47ea-a693-ec01e27aa096",
          "cacheHitRate": 0.284963271458167,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 73,
            "p90": 58,
            "p95": 49,
            "p99": 31.91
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
          "cacheHitRate": 0.3288525001569233,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 28,
            "p90": 21,
            "p95": 18,
            "p99": 12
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
          "cacheHitRate": 0.22883516800110815,
          "streamCancellation": false,
          "throughput": {
            "p50": 178,
            "p75": 128,
            "p90": 73,
            "p95": 45,
            "p99": 15.91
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
          "cacheHitRate": 0.35083230665686976,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 67,
            "p90": 56,
            "p95": 47,
            "p99": 27.91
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
          "cacheHitRate": 0.7411251482219718,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 30,
            "p90": 19,
            "p95": 14,
            "p99": 8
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
          "cacheHitRate": 0.45819088168242006,
          "streamCancellation": false,
          "throughput": {
            "p50": 194,
            "p75": 141,
            "p90": 104,
            "p95": 85,
            "p99": 50.91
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
          "cacheHitRate": 0.20686080357724243,
          "streamCancellation": false,
          "throughput": {
            "p50": 118,
            "p75": 90,
            "p90": 74,
            "p95": 62,
            "p99": 37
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
          "cacheHitRate": 0.43280308468274153,
          "streamCancellation": true,
          "throughput": {
            "p50": 177,
            "p75": 139,
            "p90": 102,
            "p95": 80,
            "p99": 36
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
          "cacheHitRate": 0.36487090327151545,
          "streamCancellation": true,
          "throughput": {
            "p50": 63,
            "p75": 47,
            "p90": 32,
            "p95": 26,
            "p99": 18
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
          "cacheHitRate": 0.09693866416260168,
          "streamCancellation": false,
          "throughput": {
            "p50": 130,
            "p75": 112,
            "p90": 96,
            "p95": 84,
            "p99": 53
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
          "cacheHitRate": 0.35682139823242237,
          "streamCancellation": true,
          "throughput": {
            "p50": 67,
            "p75": 37,
            "p90": 24,
            "p95": 19.4,
            "p99": 9.08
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
          "cacheHitRate": 0.09064340677988425,
          "streamCancellation": true,
          "throughput": {
            "p50": 104,
            "p75": 71,
            "p90": 52,
            "p95": 43,
            "p99": 27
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
          "cacheHitRate": 0.2908916091678856,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 47,
            "p90": 36,
            "p95": 28,
            "p99": 17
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
            "p50": 46,
            "p75": 33,
            "p90": 22,
            "p95": 16,
            "p99": 8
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
          "cacheHitRate": 0.2871910694309713,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 46,
            "p90": 41,
            "p95": 37,
            "p99": 26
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
            "p50": 53,
            "p75": 35,
            "p90": 22,
            "p95": 17,
            "p99": 9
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
          "cacheHitRate": 0.40909384815546185,
          "streamCancellation": false,
          "throughput": {
            "p50": 230,
            "p75": 163,
            "p90": 115,
            "p95": 90,
            "p99": 36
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
            "p50": 55,
            "p75": 34,
            "p90": 22,
            "p95": 15,
            "p99": 7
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
          "cacheHitRate": 0.41838610972079976,
          "streamCancellation": true,
          "throughput": {
            "p50": 153,
            "p75": 110,
            "p90": 78,
            "p95": 63,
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ad20736d-3f92-4cff-8034-294555a8f6a6",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 95,
            "p75": 56.25,
            "p90": 34,
            "p95": 29,
            "p99": 20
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
          "cacheHitRate": 0.02615285551537966,
          "streamCancellation": false,
          "throughput": {
            "p50": 41,
            "p75": 32,
            "p90": 22,
            "p95": 18,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
      "name": "Nemotron 3 Ultra (free)",
      "rank": 20,
      "volume": "655B",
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
          "endpointId": "72416acd-887a-4940-9ccc-1f22d9e17dbc",
          "cacheHitRate": 0,
          "streamCancellation": true
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro 0813",
      "rank": 21,
      "volume": "626B",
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
          "cacheHitRate": 0.7605530473240032,
          "streamCancellation": true,
          "throughput": {
            "p50": 73,
            "p75": 56,
            "p90": 40,
            "p95": 30,
            "p99": 18
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.9,
            0.0873,
            3.1
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "ad29d296-177b-42da-8d62-dd507d9ec1be",
          "cacheHitRate": 0.8614135686342203,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 52,
            "p90": 38,
            "p95": 30,
            "p99": 20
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
          "cacheHitRate": 0.8486771805067619,
          "streamCancellation": true,
          "throughput": {
            "p50": 60,
            "p75": 46,
            "p90": 34,
            "p95": 27,
            "p99": 16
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
          "cacheHitRate": 0.7943823060632828,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
            "p75": 40,
            "p90": 33,
            "p95": 29,
            "p99": 21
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
          "cacheHitRate": 0.8111962294838285,
          "streamCancellation": false,
          "throughput": {
            "p50": 37,
            "p75": 25,
            "p90": 22,
            "p95": 20,
            "p99": 16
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
          "cacheHitRate": 0.674981566015026,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 72,
            "p90": 53,
            "p95": 41,
            "p99": 20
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
          "cacheHitRate": 0.750203455099428,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 48.5,
            "p90": 35.6,
            "p95": 26.3,
            "p99": 13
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
          "cacheHitRate": 0.8759576227896047,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 70,
            "p90": 51,
            "p95": 39,
            "p99": 21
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
          "cacheHitRate": 0.44791369844744877,
          "streamCancellation": true,
          "throughput": {
            "p50": 66,
            "p75": 56.5,
            "p90": 45,
            "p95": 39,
            "p99": 25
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
          "cacheHitRate": 0.798371874209874,
          "streamCancellation": false,
          "throughput": {
            "p50": 43,
            "p75": 34,
            "p90": 31,
            "p95": 29.75,
            "p99": 26.15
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
          "cacheHitRate": 0.6142712741407345,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 39,
            "p90": 32,
            "p95": 29,
            "p99": 24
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
          "cacheHitRate": 0.5918526740521385,
          "streamCancellation": true,
          "throughput": {
            "p50": 34,
            "p75": 29,
            "p90": 20.7,
            "p95": 14,
            "p99": 2.47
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
          "cacheHitRate": 0.737330017872055,
          "streamCancellation": true,
          "throughput": {
            "p50": 91,
            "p75": 69,
            "p90": 54,
            "p95": 42,
            "p99": 10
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
          "cacheHitRate": 0.15900657031410573,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 40,
            "p90": 28.3,
            "p95": 22,
            "p99": 4.43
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
          "cacheHitRate": 0.7945517078379387,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 36,
            "p90": 26,
            "p95": 24,
            "p99": 20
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
          "cacheHitRate": 0.4335754001166396,
          "streamCancellation": true,
          "throughput": {
            "p50": 52,
            "p75": 42,
            "p90": 35,
            "p95": 29.8,
            "p99": 20.12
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
          "cacheHitRate": 0.7360981105425114,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 76,
            "p90": 72.3,
            "p95": 70,
            "p99": 60.15
          }
        }
      ]
    },
    {
      "id": "minimax/minimax-m3",
      "name": "MiniMax M3",
      "rank": 22,
      "volume": "560B",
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
          "cacheHitRate": 0.873182313668915,
          "streamCancellation": true,
          "throughput": {
            "p50": 27,
            "p75": 21,
            "p90": 19,
            "p95": 17,
            "p99": 14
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
          "cacheHitRate": 0.8451097827523905,
          "streamCancellation": true,
          "throughput": {
            "p50": 237,
            "p75": 162,
            "p90": 128,
            "p95": 113,
            "p99": 81.86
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
          "cacheHitRate": 0.8362522131683013,
          "streamCancellation": true,
          "throughput": {
            "p50": 56.5,
            "p75": 23,
            "p90": 20,
            "p95": 18.95,
            "p99": 15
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
          "cacheHitRate": 0.8649251975168071,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 87,
            "p90": 70,
            "p95": 57.6,
            "p99": 31.72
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
          "cacheHitRate": 0.9955229906209254,
          "streamCancellation": false,
          "throughput": {
            "p50": 34.5,
            "p75": 15,
            "p90": 11,
            "p95": 9,
            "p99": 6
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
          "cacheHitRate": 0.9685053737291524,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 108.75,
            "p90": 47.5,
            "p95": 23.75,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-lightning:free",
      "name": "Nemotron 3.5 Lightning (free)",
      "rank": 23,
      "volume": "559B",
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
          "cacheHitRate": 0.7758567365568902,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 51,
            "p90": 33,
            "p95": 23,
            "p99": 9
          }
        }
      ]
    },
    {
      "id": "tencent/hy4",
      "name": "Hy4",
      "rank": 24,
      "volume": "554B",
      "endpoints": [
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
          "cacheHitRate": 0.9779675599202409,
          "streamCancellation": false,
          "throughput": {
            "p50": 35,
            "p75": 20,
            "p90": 13,
            "p95": 9,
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
          "cacheHitRate": 0.9406615516095959,
          "streamCancellation": true,
          "throughput": {
            "p50": 42,
            "p75": 27,
            "p90": 21,
            "p95": 14,
            "p99": 5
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
          "cacheHitRate": 0.9613238928086967,
          "streamCancellation": true,
          "throughput": {
            "p50": 106,
            "p75": 91,
            "p90": 77,
            "p95": 61,
            "p99": 39
          }
        },
        {
          "provider": "Venice",
          "tag": "venice/fp4",
          "tier": null,
          "rates": [
            1.0425,
            0.0525,
            3.12625
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "6e13e818-e84e-4c30-b189-42a89e99b59b",
          "cacheHitRate": 0.9440041597193221,
          "streamCancellation": true,
          "throughput": {
            "p50": 148,
            "p75": 96.5,
            "p90": 59.2,
            "p95": 41.8,
            "p99": 18.18
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-small",
      "name": "Inkling 2 Small",
      "rank": 25,
      "volume": "531B",
      "endpoints": [
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.075,
            0.015,
            0.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "05f7ae8d-5a6b-4ad0-98f0-6761bf580ada",
          "cacheHitRate": 0.9417739614307966,
          "streamCancellation": false,
          "throughput": {
            "p50": 92,
            "p75": 66,
            "p90": 49.1,
            "p95": 41,
            "p99": 27
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp4",
          "tier": null,
          "rates": [
            0.15,
            0.03,
            0.5
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f3ffa6f6-7ad5-4e52-b474-180aa53e9c62",
          "cacheHitRate": 0.9359477355211706,
          "streamCancellation": false,
          "throughput": {
            "p50": 169,
            "p75": 122,
            "p90": 85,
            "p95": 69,
            "p99": 49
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
          "cacheHitRate": 0.719006475041602,
          "streamCancellation": true,
          "throughput": {
            "p50": 514,
            "p75": 393,
            "p90": 295.6,
            "p95": 253.2,
            "p99": 154.12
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
          "cacheHitRate": 0.8979540597487764,
          "streamCancellation": true,
          "throughput": {
            "p50": 320,
            "p75": 233,
            "p90": 132.2,
            "p95": 79.6,
            "p99": 47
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
          "cacheHitRate": 0.5940409123115025,
          "streamCancellation": true,
          "throughput": {
            "p50": 240.5,
            "p75": 173,
            "p90": 108,
            "p95": 81,
            "p99": 48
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
          "cacheHitRate": 0.8231639290726551,
          "streamCancellation": true,
          "throughput": {
            "p50": 234,
            "p75": 181,
            "p90": 104.4,
            "p95": 86.2,
            "p99": 76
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
          "cacheHitRate": 0.8697311045498802,
          "streamCancellation": false,
          "throughput": {
            "p50": 267,
            "p75": 206,
            "p90": 171,
            "p95": 153,
            "p99": 119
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
          "cacheHitRate": 0.9042082672850011,
          "streamCancellation": true,
          "throughput": {
            "p50": 154,
            "p75": 111,
            "p90": 74,
            "p95": 49.5,
            "p99": 28.9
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
          "cacheHitRate": 0.847125607049064,
          "streamCancellation": true,
          "throughput": {
            "p50": 309,
            "p75": 273,
            "p90": 244.2,
            "p95": 211.6,
            "p99": 157.74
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
          "cacheHitRate": 0.9734530887791385,
          "streamCancellation": true,
          "throughput": {
            "p50": 241,
            "p75": 175,
            "p90": 133,
            "p95": 104,
            "p99": 58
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
          "cacheHitRate": 0.7868301153816771,
          "streamCancellation": true,
          "throughput": {
            "p50": 214,
            "p75": 165,
            "p90": 121,
            "p95": 103,
            "p99": 66.68
          }
        }
      ]
    },
    {
      "id": "google/gemma-4-26b-a4b-it",
      "name": "Gemma 4 26B A4B",
      "rank": 26,
      "volume": "517B",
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
          "cacheHitRate": 0.288012249745148,
          "streamCancellation": false,
          "throughput": {
            "p50": 74,
            "p75": 61,
            "p90": 50,
            "p95": 44,
            "p99": 28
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
          "cacheHitRate": 0.5600404684511153,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 61,
            "p90": 45,
            "p95": 39,
            "p99": 29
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
          "cacheHitRate": 0.8319673552082965,
          "streamCancellation": false,
          "throughput": {
            "p50": 146,
            "p75": 72.75,
            "p90": 45,
            "p95": 39,
            "p99": 21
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
          "cacheHitRate": 0.39502484400715937,
          "streamCancellation": false,
          "throughput": {
            "p50": 142,
            "p75": 107,
            "p90": 72,
            "p95": 57,
            "p99": 43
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
          "cacheHitRate": 0.20052524371942862,
          "streamCancellation": true,
          "throughput": {
            "p50": 149.5,
            "p75": 102,
            "p90": 71,
            "p95": 63,
            "p99": 49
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
          "cacheHitRate": 0.1695609625262489,
          "streamCancellation": true,
          "throughput": {
            "p50": 91.5,
            "p75": 76,
            "p90": 64,
            "p95": 57,
            "p99": 47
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
          "cacheHitRate": 0.14954532246625293,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 95,
            "p90": 79,
            "p95": 71,
            "p99": 55.27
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
            "p50": 57,
            "p75": 46,
            "p90": 38,
            "p95": 33,
            "p99": 25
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
          "cacheHitRate": 0.20579861141887348,
          "streamCancellation": false,
          "throughput": {
            "p50": 188,
            "p75": 143,
            "p90": 118,
            "p95": 105,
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
          "cacheHitRate": 0.2720674224593397,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 146,
            "p90": 121,
            "p95": 106,
            "p99": 79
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
          "cacheHitRate": 0.04005930492118042,
          "streamCancellation": true,
          "throughput": {
            "p50": 47,
            "p75": 40,
            "p90": 29,
            "p95": 25,
            "p99": 23
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/bf16",
          "tier": null,
          "rates": [
            0.1,
            0.05,
            0.36
          ],
          "status": 0,
          "quantization": "bf16",
          "privacy": "private",
          "endpointId": "484aa713-3b4b-456a-8586-e666d97114aa",
          "cacheHitRate": 0.014821071633097725,
          "streamCancellation": false,
          "throughput": {
            "p50": 134,
            "p75": 94,
            "p90": 67,
            "p95": 52.2,
            "p99": 31.92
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
          "cacheHitRate": 0.22595270315556426,
          "streamCancellation": false,
          "throughput": {
            "p50": 125,
            "p75": 91,
            "p90": 65,
            "p95": 50.4,
            "p99": 33.34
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
          "cacheHitRate": 0.6518636829033829,
          "streamCancellation": true,
          "throughput": {
            "p50": 94.5,
            "p75": 76,
            "p90": 68,
            "p95": 62,
            "p99": 41.85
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
          "cacheHitRate": 0.44314906517102876,
          "streamCancellation": false,
          "throughput": {
            "p50": 109,
            "p75": 94,
            "p90": 60,
            "p95": 47.2,
            "p99": 23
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
          "cacheHitRate": 0.48122133044930226,
          "streamCancellation": false,
          "throughput": {
            "p50": 33,
            "p75": 28,
            "p90": 23,
            "p95": 21,
            "p99": 17
          }
        }
      ]
    },
    {
      "id": "amazon/ergo-1.0",
      "name": "Amazon Ergo",
      "rank": 27,
      "volume": "461B",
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
          "cacheHitRate": 0.9402999532063152,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 101,
            "p90": 81,
            "p95": 70,
            "p99": 39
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
          "cacheHitRate": 0.9027235088378182,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 100,
            "p90": 81,
            "p95": 72,
            "p99": 46.54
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
          "cacheHitRate": 0.9690353162318931,
          "streamCancellation": false,
          "throughput": {
            "p50": 215.5,
            "p75": 174,
            "p90": 127.4,
            "p95": 101.85,
            "p99": 60.28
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
          "cacheHitRate": 0.9569760647695147,
          "streamCancellation": false,
          "throughput": {
            "p50": 225,
            "p75": 194,
            "p90": 159,
            "p95": 128,
            "p99": 83.04
          }
        },
        {
          "provider": "Morph",
          "tag": "morph/fp4",
          "tier": null,
          "rates": [
            1,
            0.03,
            2.673
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "a343a86e-5ced-492c-a828-327c9361b964",
          "cacheHitRate": 0.9599683759046306,
          "streamCancellation": true,
          "throughput": {
            "p50": 209,
            "p75": 162,
            "p90": 120.5,
            "p95": 101,
            "p99": 60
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
          "cacheHitRate": 0.9317264341263822,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 136.25,
            "p90": 124,
            "p95": 108.75,
            "p99": 54.4
          }
        },
        {
          "provider": "PrimaLabs",
          "tag": "primalabs/mxfp4",
          "tier": null,
          "rates": [
            1,
            0.03,
            3
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "136196d3-cb8d-49d3-b91b-2e8e4a2dcbfe",
          "cacheHitRate": 0.9383737206653877,
          "streamCancellation": false,
          "throughput": {
            "p50": 199,
            "p75": 174,
            "p90": 150,
            "p95": 121.2,
            "p99": 63.72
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
          "cacheHitRate": 0.8358190784758878,
          "streamCancellation": true,
          "throughput": {
            "p50": 157,
            "p75": 130,
            "p90": 102,
            "p95": 84,
            "p99": 58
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
          "cacheHitRate": 0.9665828432358851,
          "streamCancellation": true,
          "throughput": {
            "p50": 198,
            "p75": 164.5,
            "p90": 119.8,
            "p95": 87.3,
            "p99": 57.98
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
          "cacheHitRate": 0.9801030703657622,
          "streamCancellation": false,
          "throughput": {
            "p50": 197,
            "p75": 107,
            "p90": 56,
            "p95": 41.75,
            "p99": 23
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
          "cacheHitRate": 0.9142199339867102,
          "streamCancellation": false,
          "throughput": {
            "p50": 163,
            "p75": 101.5,
            "p90": 36.8,
            "p95": 28,
            "p99": 13.66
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
          "cacheHitRate": 0.2206896551724138,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 105,
            "p90": 84,
            "p95": 69.3,
            "p99": 43.86
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.2",
      "name": "GLM 5.2",
      "rank": 28,
      "volume": "455B",
      "endpoints": [
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.007,
            0.006,
            5.8
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "109db0e9-3511-468c-9a73-a8128eed7137",
          "cacheHitRate": 0.6500824756317941,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 65,
            "p90": 46,
            "p95": 35,
            "p99": 16
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer",
          "tier": null,
          "rates": [
            0.19,
            0.18,
            7.6
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f63eff9a-3ae9-4bad-9303-ba1709491054",
          "cacheHitRate": 0.7706950758506644,
          "streamCancellation": true,
          "throughput": {
            "p50": 89,
            "p75": 66,
            "p90": 47,
            "p95": 31,
            "p99": 14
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
          "status": -2,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "58d896f7-129c-4687-9f6b-8fe19dba81b8",
          "cacheHitRate": 0.6357960128463244,
          "streamCancellation": true,
          "throughput": {
            "p50": 48,
            "p75": 34,
            "p90": 22,
            "p95": 14,
            "p99": 6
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
          "cacheHitRate": 0.9135830425766196,
          "streamCancellation": true,
          "throughput": {
            "p50": 22,
            "p75": 15,
            "p90": 10,
            "p95": 8,
            "p99": 5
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
          "cacheHitRate": 0.6030883689838746,
          "streamCancellation": true,
          "throughput": {
            "p50": 58,
            "p75": 46,
            "p90": 32.4,
            "p95": 24,
            "p99": 11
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
          "cacheHitRate": 0.5516652857639759,
          "streamCancellation": true,
          "throughput": {
            "p50": 188,
            "p75": 132,
            "p90": 69,
            "p95": 61,
            "p99": 43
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
          "cacheHitRate": 0.8474675263808581,
          "streamCancellation": false,
          "throughput": {
            "p50": 89,
            "p75": 82,
            "p90": 75,
            "p95": 70,
            "p99": 46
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
          "cacheHitRate": 0.5861477184920766,
          "streamCancellation": true,
          "throughput": {
            "p50": 111,
            "p75": 96,
            "p90": 81,
            "p95": 62.6,
            "p99": 40.08
          }
        },
        {
          "provider": "Featherless",
          "tag": "featherless",
          "tier": null,
          "rates": [
            0.84,
            0.156,
            2.64
          ],
          "status": -2,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "ba212ec2-c6fd-4672-aaa6-4589bf6be0bf",
          "cacheHitRate": 0.5085890462726694,
          "streamCancellation": true,
          "throughput": {
            "p50": 87,
            "p75": 71,
            "p90": 55.2,
            "p95": 50.8,
            "p99": 23.64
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
          "cacheHitRate": 0.5522067014827734,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 45,
            "p90": 30,
            "p95": 18.4,
            "p99": 8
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
          "cacheHitRate": 0.9298351408685942,
          "streamCancellation": false,
          "throughput": {
            "p50": 51,
            "p75": 39,
            "p90": 30,
            "p95": 28.2,
            "p99": 23.92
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
          "cacheHitRate": 0.683398304851861,
          "streamCancellation": false,
          "throughput": {
            "p50": 75,
            "p75": 56,
            "p90": 39,
            "p95": 35.5,
            "p99": 27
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
          "cacheHitRate": 0.721611286549884,
          "streamCancellation": true,
          "throughput": {
            "p50": 110,
            "p75": 89,
            "p90": 65,
            "p95": 50,
            "p99": 33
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
          "cacheHitRate": 0.6608412833259251,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 104,
            "p90": 53,
            "p95": 37,
            "p99": 21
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
          "cacheHitRate": 0.7950138229014028,
          "streamCancellation": true,
          "throughput": {
            "p50": 108.5,
            "p75": 91,
            "p90": 73,
            "p95": 60,
            "p99": 41.46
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
          "cacheHitRate": 0.5230283466941203,
          "streamCancellation": true,
          "throughput": {
            "p50": 173,
            "p75": 113,
            "p90": 83,
            "p95": 64.15,
            "p99": 44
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
          "cacheHitRate": 0.9076449214856727,
          "streamCancellation": true,
          "throughput": {
            "p50": 62,
            "p75": 48,
            "p90": 36,
            "p95": 29,
            "p99": 15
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
          "cacheHitRate": 0.6949860320925133,
          "streamCancellation": true,
          "throughput": {
            "p50": 223,
            "p75": 175,
            "p90": 128.8,
            "p95": 97,
            "p99": 63.28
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
          "cacheHitRate": 0.7473198887798109,
          "streamCancellation": true,
          "throughput": {
            "p50": 201,
            "p75": 153.5,
            "p90": 119.4,
            "p95": 104,
            "p99": 68.74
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
          "cacheHitRate": 0.37463853938249747,
          "streamCancellation": false,
          "throughput": {
            "p50": 76,
            "p75": 67,
            "p90": 47,
            "p95": 37,
            "p99": 26.84
          }
        }
      ]
    },
    {
      "id": "recursive/flint-v1.1:free",
      "name": "Flint 1.1 (free)",
      "rank": 29,
      "volume": "420B",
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
          "status": -2,
          "quantization": "bf16",
          "privacy": "logs",
          "endpointId": "2fb348b6-a109-4c32-b54a-5c2305f0413d",
          "cacheHitRate": 0.49569919019821523,
          "streamCancellation": false,
          "throughput": {
            "p50": 16,
            "p75": 10,
            "p90": 3,
            "p95": 2,
            "p99": 1
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4-pro",
      "name": "DeepSeek V4 Pro 0423",
      "rank": 30,
      "volume": "406B",
      "endpoints": [
        {
          "provider": "Relace",
          "tag": "relace/fp4",
          "tier": null,
          "rates": [
            0.89,
            0.2,
            1.5069
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "2ea81970-3427-4ca6-a707-824832e58904",
          "cacheHitRate": 0.803818816411618,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 107,
            "p90": 82,
            "p95": 65,
            "p99": 29.91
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
          "cacheHitRate": 0.6651325303487559,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 36,
            "p90": 29,
            "p95": 23,
            "p99": 13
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
          "cacheHitRate": 0.783282693023873,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 45,
            "p90": 34,
            "p95": 28,
            "p99": 20
          }
        },
        {
          "provider": "Inworld",
          "tag": "inworld",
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
          "cacheHitRate": 0.8863892976747154,
          "streamCancellation": false,
          "throughput": {
            "p50": 111,
            "p75": 85,
            "p90": 59,
            "p95": 45,
            "p99": 20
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
          "cacheHitRate": 0.7688889596890847,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 60,
            "p90": 44.1,
            "p95": 37,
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
          "cacheHitRate": 0.8467369605630325,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 37,
            "p90": 30,
            "p95": 22,
            "p99": 18.4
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
          "cacheHitRate": 0.8904730235917497,
          "streamCancellation": false,
          "throughput": {
            "p50": 79,
            "p75": 60.75,
            "p90": 46.3,
            "p95": 39,
            "p99": 27.46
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
          "cacheHitRate": 0.6250227248649421,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 40,
            "p90": 36,
            "p95": 33,
            "p99": 28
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
          "cacheHitRate": 0.8685545057759905,
          "streamCancellation": true,
          "throughput": {
            "p50": 81.5,
            "p75": 59,
            "p90": 43.9,
            "p95": 38,
            "p99": 15.29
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
          "cacheHitRate": 0.761124099909865,
          "streamCancellation": true,
          "throughput": {
            "p50": 71,
            "p75": 56,
            "p90": 44,
            "p95": 35.7,
            "p99": 23.61
          }
        }
      ]
    },
    {
      "id": "z-ai/glm-5.3:free",
      "name": "GLM 5.3 (free)",
      "rank": 31,
      "volume": "395B",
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
          "cacheHitRate": 0.7938919973604933,
          "streamCancellation": false,
          "throughput": {
            "p50": 48,
            "p75": 25,
            "p90": 11,
            "p95": 6,
            "p99": 3
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-nemo",
      "name": "Mistral Nemo",
      "rank": 32,
      "volume": "381B",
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
            "p50": 25,
            "p75": 18,
            "p90": 14,
            "p95": 12,
            "p99": 9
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
          "cacheHitRate": 0.5018167209154627,
          "streamCancellation": true,
          "throughput": {
            "p50": 96,
            "p75": 90,
            "p90": 82,
            "p95": 77,
            "p99": 63.71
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
            "p50": 52,
            "p75": 43,
            "p90": 35,
            "p95": 31,
            "p99": 24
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
          "cacheHitRate": 0.7149282350143175,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 41,
            "p90": 27,
            "p95": 23,
            "p99": 18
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
          "cacheHitRate": 0.38892212530405046,
          "streamCancellation": false,
          "throughput": {
            "p50": 62,
            "p75": 51,
            "p90": 38,
            "p95": 33,
            "p99": 20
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
          "cacheHitRate": 0.25906597049024205,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 37,
            "p90": 32,
            "p95": 30,
            "p99": 25
          }
        }
      ]
    },
    {
      "id": "thinkingmachines/inkling-2-mini",
      "name": "Inkling 2 Mini",
      "rank": 33,
      "volume": "358B",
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
          "cacheHitRate": 0.16790233239020763,
          "streamCancellation": false,
          "throughput": {
            "p50": 53,
            "p75": 38,
            "p90": 28,
            "p95": 23,
            "p99": 15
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
          "cacheHitRate": 0.834620207568559,
          "streamCancellation": false,
          "throughput": {
            "p50": 324,
            "p75": 229.25,
            "p90": 160.1,
            "p95": 125.05,
            "p99": 77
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
          "cacheHitRate": 0.7958583559929546,
          "streamCancellation": true,
          "throughput": {
            "p50": 112,
            "p75": 66,
            "p90": 39,
            "p95": 26,
            "p99": 11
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
          "cacheHitRate": 0.9385195262677561,
          "streamCancellation": false,
          "throughput": {
            "p50": 300,
            "p75": 194,
            "p90": 114,
            "p95": 80,
            "p99": 48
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
          "cacheHitRate": 0.5928345639894645,
          "streamCancellation": false,
          "throughput": {
            "p50": 117,
            "p75": 73,
            "p90": 48,
            "p95": 33,
            "p99": 5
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
          "cacheHitRate": 0.9231652557312663,
          "streamCancellation": true,
          "throughput": {
            "p50": 195.5,
            "p75": 143,
            "p90": 106,
            "p95": 89,
            "p99": 62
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
          "cacheHitRate": 0.9249719685865976,
          "streamCancellation": false,
          "throughput": {
            "p50": 304.5,
            "p75": 221,
            "p90": 152.7,
            "p95": 117.45,
            "p99": 80.29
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
          "cacheHitRate": 0.7411761846299756,
          "streamCancellation": false,
          "throughput": {
            "p50": 320,
            "p75": 255,
            "p90": 231.8,
            "p95": 222.2,
            "p99": 186.84
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k3",
      "name": "Kimi K3",
      "rank": 34,
      "volume": "335B",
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
          "cacheHitRate": 0.9171506746804307,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 94,
            "p90": 73.2,
            "p95": 58.6,
            "p99": 26.12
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
          "cacheHitRate": 0.9081842211105626,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 81,
            "p90": 63.5,
            "p95": 47.75,
            "p99": 22.95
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
          "cacheHitRate": 0.7441491741023714,
          "streamCancellation": true,
          "throughput": {
            "p50": 121,
            "p75": 89.25,
            "p90": 50,
            "p95": 36.45,
            "p99": 15.89
          }
        },
        {
          "provider": "Wafer",
          "tag": "wafer/us",
          "tier": null,
          "rates": [
            0.398,
            0.187,
            10.656
          ],
          "status": 0,
          "quantization": "mxfp4",
          "privacy": "private",
          "endpointId": "7ebfbbfa-66db-4673-a42b-cbd241283671",
          "cacheHitRate": 0.9048639444346313,
          "streamCancellation": true,
          "throughput": {
            "p50": 116,
            "p75": 91,
            "p90": 70,
            "p95": 54,
            "p99": 30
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
          "cacheHitRate": 0.8690881469443562,
          "streamCancellation": false,
          "throughput": {
            "p50": 126,
            "p75": 95,
            "p90": 69,
            "p95": 57,
            "p99": 31.6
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
          "cacheHitRate": 0.8281154661970183,
          "streamCancellation": true,
          "throughput": {
            "p50": 61,
            "p75": 44,
            "p90": 36,
            "p95": 30.9,
            "p99": 22.24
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
          "cacheHitRate": 0.8484524190078107,
          "streamCancellation": true,
          "throughput": {
            "p50": 71.5,
            "p75": 53.5,
            "p90": 38.3,
            "p95": 29,
            "p99": 14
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
          "cacheHitRate": 0.8401912226370711,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 74,
            "p90": 57,
            "p95": 43,
            "p99": 19.51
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
          "cacheHitRate": 0.8265770372464698,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 64.25,
            "p90": 48.5,
            "p95": 40.25,
            "p99": 27.1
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
          "cacheHitRate": 0.8567178005136887,
          "streamCancellation": true,
          "throughput": {
            "p50": 102,
            "p75": 72.75,
            "p90": 49.9,
            "p95": 40.85,
            "p99": 28.92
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
          "cacheHitRate": 0.7665513976749689,
          "streamCancellation": false,
          "throughput": {
            "p50": 84,
            "p75": 44,
            "p90": 27.4,
            "p95": 15,
            "p99": 11.42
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
          "cacheHitRate": 0.8546078548839694,
          "streamCancellation": true,
          "throughput": {
            "p50": 149,
            "p75": 120,
            "p90": 92,
            "p95": 78,
            "p99": 51.6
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
          "cacheHitRate": 0.709773061519125,
          "streamCancellation": true,
          "throughput": {
            "p50": 44,
            "p75": 29,
            "p90": 21,
            "p95": 17,
            "p99": 11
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
          "cacheHitRate": 0.8350496549779789,
          "streamCancellation": true,
          "throughput": {
            "p50": 86,
            "p75": 68,
            "p90": 58,
            "p95": 51,
            "p99": 38.37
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
          "cacheHitRate": 0.049243353074460296,
          "streamCancellation": false,
          "throughput": {
            "p50": 85,
            "p75": 68,
            "p90": 58,
            "p95": 51,
            "p99": 41.77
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
          "cacheHitRate": 0.8681903561814862,
          "streamCancellation": false,
          "throughput": {
            "p50": 159,
            "p75": 103.5,
            "p90": 63,
            "p95": 44.9,
            "p99": 21.56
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
          "cacheHitRate": 0.8638078128892722,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 102,
            "p90": 74,
            "p95": 56,
            "p99": 27.75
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
          "cacheHitRate": 0.4810197969884506,
          "streamCancellation": true,
          "throughput": {
            "p50": 83,
            "p75": 19,
            "p90": 12,
            "p95": 10,
            "p99": 5.92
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
          "cacheHitRate": 0.8919020506372443,
          "streamCancellation": true,
          "throughput": {
            "p50": 79,
            "p75": 43,
            "p90": 34,
            "p95": 29,
            "p99": 20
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
          "cacheHitRate": 0.7935320496286207,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 82,
            "p90": 61.6,
            "p95": 49.8,
            "p99": 20.68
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
          "cacheHitRate": 0.8157554388923727,
          "streamCancellation": true,
          "throughput": {
            "p50": 85.5,
            "p75": 67.5,
            "p90": 46.5,
            "p95": 32.25,
            "p99": 14.65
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
          "cacheHitRate": 0.7019105904063538,
          "streamCancellation": true,
          "throughput": {
            "p50": 40,
            "p75": 35,
            "p90": 30,
            "p95": 25.8,
            "p99": 16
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
          "cacheHitRate": 0.9244100496972671,
          "streamCancellation": false,
          "throughput": {
            "p50": 187,
            "p75": 122,
            "p90": 75,
            "p95": 42.5,
            "p99": 4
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
          "cacheHitRate": 0.8253840206611798,
          "streamCancellation": false,
          "throughput": {
            "p50": 66,
            "p75": 57,
            "p90": 47,
            "p95": 41,
            "p99": 23.78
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
          "cacheHitRate": 0.09561977054509246,
          "streamCancellation": true,
          "throughput": {
            "p50": 95.5,
            "p75": 57.5,
            "p90": 37,
            "p95": 33.65,
            "p99": 21.72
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
          "cacheHitRate": 0.8934802030067557,
          "streamCancellation": true,
          "throughput": {
            "p50": 133,
            "p75": 103,
            "p90": 70,
            "p95": 53,
            "p99": 26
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
          "cacheHitRate": 0.5819689199953572,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 36,
            "p90": 25,
            "p95": 20,
            "p99": 13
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
          "cacheHitRate": 0.9208443107462906,
          "streamCancellation": true,
          "throughput": {
            "p50": 127.5,
            "p75": 99.75,
            "p90": 76,
            "p95": 59.75,
            "p99": 28.75
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.8-27b",
      "name": "Qwen3.8 27B",
      "rank": 35,
      "volume": "334B",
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
          "cacheHitRate": 0.1890090048754733,
          "streamCancellation": false,
          "throughput": {
            "p50": 46,
            "p75": 41,
            "p90": 33.4,
            "p95": 27.2,
            "p99": 12.28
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
          "cacheHitRate": 0.6466447258785856,
          "streamCancellation": true,
          "throughput": {
            "p50": 84,
            "p75": 53,
            "p90": 38,
            "p95": 31,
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
          "cacheHitRate": 0.5120980124275931,
          "streamCancellation": true,
          "throughput": {
            "p50": 169,
            "p75": 101,
            "p90": 67,
            "p95": 46.7,
            "p99": 29.74
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/flex",
          "tier": "flex",
          "rates": [
            0.06,
            0.05,
            1.95
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "3b527ad0-c5e2-4b70-a913-8774d5b1a887",
          "cacheHitRate": 0.49589858057411984,
          "streamCancellation": false,
          "throughput": {
            "p50": 133,
            "p75": 85.75,
            "p90": 59.7,
            "p95": 46.35,
            "p99": 26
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
          "cacheHitRate": 0.685392981227649,
          "streamCancellation": true,
          "throughput": {
            "p50": 287,
            "p75": 209.75,
            "p90": 154,
            "p95": 130,
            "p99": 90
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
          "cacheHitRate": 0.7780338642876359,
          "streamCancellation": true,
          "throughput": {
            "p50": 43,
            "p75": 35,
            "p90": 28.2,
            "p95": 24,
            "p99": 12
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
          "cacheHitRate": 0.690430154919778,
          "streamCancellation": false,
          "throughput": {
            "p50": 182,
            "p75": 123,
            "p90": 78,
            "p95": 64.9,
            "p99": 42.36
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
          "cacheHitRate": 0.8180430139275966,
          "streamCancellation": false,
          "throughput": {
            "p50": 154,
            "p75": 121.5,
            "p90": 98,
            "p95": 77.1,
            "p99": 32.62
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
          "cacheHitRate": 0.43192732254053684,
          "streamCancellation": false,
          "throughput": {
            "p50": 262.5,
            "p75": 181,
            "p90": 131.7,
            "p95": 110,
            "p99": 69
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
          "cacheHitRate": 0.6269941766864362,
          "streamCancellation": true,
          "throughput": {
            "p50": 126,
            "p75": 98,
            "p90": 67,
            "p95": 55,
            "p99": 33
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
          "cacheHitRate": 0.6218405174756754,
          "streamCancellation": true,
          "throughput": {
            "p50": 65,
            "p75": 41,
            "p90": 29,
            "p95": 22,
            "p99": 9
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
          "cacheHitRate": 0.7329830619094181,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 73,
            "p90": 65,
            "p95": 60.4,
            "p99": 49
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
          "cacheHitRate": 0.7063390778035047,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 141,
            "p90": 116,
            "p95": 101,
            "p99": 61.03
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
          "cacheHitRate": 0.4186448266739514,
          "streamCancellation": true,
          "throughput": {
            "p50": 185,
            "p75": 115,
            "p90": 88,
            "p95": 79,
            "p99": 49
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
          "cacheHitRate": 0.3964502254951768,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 54,
            "p90": 49,
            "p95": 46,
            "p99": 38
          }
        },
        {
          "provider": "PrimeIntellect",
          "tag": "primeintellect/fp8",
          "tier": null,
          "rates": [
            0.24,
            0.05,
            2.2
          ],
          "status": 0,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "a5d87341-6ae9-4c73-94c3-447f3c3b6373",
          "cacheHitRate": 0.25458877671347807,
          "streamCancellation": false,
          "throughput": {
            "p50": 149.5,
            "p75": 101.75,
            "p90": 81,
            "p95": 67.95,
            "p99": 53.59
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
          "cacheHitRate": 0.5097157262745878,
          "streamCancellation": true,
          "throughput": {
            "p50": 109,
            "p75": 88.75,
            "p90": 73.1,
            "p95": 60.1,
            "p99": 52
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
          "cacheHitRate": 0.43698226056350836,
          "streamCancellation": true,
          "throughput": {
            "p50": 214,
            "p75": 146,
            "p90": 101,
            "p95": 83.8,
            "p99": 56.56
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
            "p50": 19,
            "p75": 14,
            "p90": 8,
            "p95": 5,
            "p99": 1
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
          "cacheHitRate": 0.9065885725629604,
          "streamCancellation": false,
          "throughput": {
            "p50": 60,
            "p75": 46,
            "p90": 31,
            "p95": 23,
            "p99": 11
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
          "cacheHitRate": 0.012047696956822042,
          "streamCancellation": false,
          "throughput": {
            "p50": 145,
            "p75": 91,
            "p90": 51.4,
            "p95": 40,
            "p99": 23.52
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
            "p50": 39,
            "p75": 26,
            "p90": 14,
            "p95": 11,
            "p99": 6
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
          "cacheHitRate": 0.609315799879268,
          "streamCancellation": true,
          "throughput": {
            "p50": 799,
            "p75": 586.25,
            "p90": 333.6,
            "p95": 191.2,
            "p99": 107.26
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-120b",
      "name": "gpt-oss-120b",
      "rank": 36,
      "volume": "325B",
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
          "cacheHitRate": 0.68347494081668,
          "streamCancellation": true,
          "throughput": {
            "p50": 59,
            "p75": 47,
            "p90": 40,
            "p95": 36,
            "p99": 30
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
          "cacheHitRate": 0.616155709235334,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 62,
            "p90": 53,
            "p95": 50,
            "p99": 45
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
          "cacheHitRate": 0.5864950390550137,
          "streamCancellation": true,
          "throughput": {
            "p50": 85,
            "p75": 57,
            "p90": 48,
            "p95": 44,
            "p99": 37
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
          "cacheHitRate": 0.7692520158579979,
          "streamCancellation": true,
          "throughput": {
            "p50": 49,
            "p75": 36,
            "p90": 26,
            "p95": 21,
            "p99": 14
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
          "cacheHitRate": 0.5196718931995364,
          "streamCancellation": true,
          "throughput": {
            "p50": 227,
            "p75": 187,
            "p90": 153,
            "p95": 131,
            "p99": 86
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
          "cacheHitRate": 0.40536103991072553,
          "streamCancellation": true,
          "throughput": {
            "p50": 45,
            "p75": 36,
            "p90": 29,
            "p95": 24,
            "p99": 18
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
          "cacheHitRate": 0.10469242997523055,
          "streamCancellation": false,
          "throughput": {
            "p50": 257,
            "p75": 224,
            "p90": 178,
            "p95": 153,
            "p99": 125.91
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
          "cacheHitRate": 0.43138335090909147,
          "streamCancellation": true,
          "throughput": {
            "p50": 193,
            "p75": 150,
            "p90": 98,
            "p95": 88.5,
            "p99": 66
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
          "cacheHitRate": 0.25538141162709754,
          "streamCancellation": false,
          "throughput": {
            "p50": 188,
            "p75": 132.5,
            "p90": 91.6,
            "p95": 69.3,
            "p99": 30.52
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
          "cacheHitRate": 0.5098039343422878,
          "streamCancellation": true,
          "throughput": {
            "p50": 93,
            "p75": 79,
            "p90": 66,
            "p95": 58,
            "p99": 42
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
          "cacheHitRate": 0.46828652617583,
          "streamCancellation": true,
          "throughput": {
            "p50": 299,
            "p75": 267,
            "p90": 237,
            "p95": 214,
            "p99": 141.15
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
          "cacheHitRate": 0.3801090323721483,
          "streamCancellation": true,
          "throughput": {
            "p50": 290,
            "p75": 230,
            "p90": 183.4,
            "p95": 160.2,
            "p99": 117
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
          "status": -5,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f487438c-e29a-408a-b38b-14045101a90d",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 239,
            "p75": 121,
            "p90": 51,
            "p95": 30,
            "p99": 7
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
            "p50": 276,
            "p75": 204,
            "p90": 142.9,
            "p95": 123,
            "p99": 61.39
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
            "p50": 18,
            "p75": 8,
            "p90": 6,
            "p95": 5,
            "p99": 4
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
          "cacheHitRate": 0.32585743627064284,
          "streamCancellation": true,
          "throughput": {
            "p50": 219,
            "p75": 183,
            "p90": 144,
            "p95": 125,
            "p99": 91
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
            "p50": 204,
            "p75": 171,
            "p90": 141.4,
            "p95": 134.4,
            "p99": 82.64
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
          "cacheHitRate": 0.5805754683981096,
          "streamCancellation": false,
          "throughput": {
            "p50": 583,
            "p75": 473,
            "p90": 363,
            "p95": 294,
            "p99": 185.82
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
          "cacheHitRate": 0.6357422371245343,
          "streamCancellation": true,
          "throughput": {
            "p50": 882,
            "p75": 517,
            "p90": 338,
            "p95": 277.55,
            "p99": 183
          }
        }
      ]
    },
    {
      "id": "meta/muse-glimmer-1.5",
      "name": "Muse Glimmer 1.5",
      "rank": 37,
      "volume": "304B",
      "endpoints": [
        {
          "provider": "Io Net",
          "tag": "io-net/fp4",
          "tier": null,
          "rates": [
            0.29,
            0.039,
            1.2
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "f7679217-1d86-4aaa-a44f-e29188a4ae85",
          "cacheHitRate": 0.5969373981988099,
          "streamCancellation": true,
          "throughput": {
            "p50": 60.5,
            "p75": 26,
            "p90": 19,
            "p95": 16,
            "p99": 12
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
          "cacheHitRate": 0.730952127315878,
          "streamCancellation": true,
          "throughput": {
            "p50": 117.5,
            "p75": 91.5,
            "p90": 62.5,
            "p95": 51.75,
            "p99": 29.55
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
          "cacheHitRate": 0.907792273557443,
          "streamCancellation": false,
          "throughput": {
            "p50": 237,
            "p75": 164,
            "p90": 116.3,
            "p95": 93,
            "p99": 56.63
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
          "cacheHitRate": 0.9162803392526137,
          "streamCancellation": true,
          "throughput": {
            "p50": 236,
            "p75": 158,
            "p90": 95,
            "p95": 70,
            "p99": 44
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
          "cacheHitRate": 0.8584053610934209,
          "streamCancellation": false,
          "throughput": {
            "p50": 304,
            "p75": 171,
            "p90": 111,
            "p95": 88,
            "p99": 55
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.6-35b-a3b",
      "name": "Qwen3.6 35B A3B",
      "rank": 38,
      "volume": "265B",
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
          "cacheHitRate": 0.0840678010761503,
          "streamCancellation": false,
          "throughput": {
            "p50": 45,
            "p75": 37,
            "p90": 31,
            "p95": 27,
            "p99": 16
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
          "cacheHitRate": 0.4523915092011663,
          "streamCancellation": false,
          "throughput": {
            "p50": 253,
            "p75": 186,
            "p90": 127,
            "p95": 101,
            "p99": 57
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
          "status": -5,
          "quantization": "fp8",
          "privacy": "private",
          "endpointId": "1202fc7c-2fd7-4678-ab1b-a43c8aeb3465",
          "cacheHitRate": 0.023625415278356748,
          "streamCancellation": true,
          "throughput": {
            "p50": 107,
            "p75": 78,
            "p90": 51,
            "p95": 42,
            "p99": 22.5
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
          "streamCancellation": false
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
          "cacheHitRate": 0.04973559407589689,
          "streamCancellation": true,
          "throughput": {
            "p50": 138,
            "p75": 108,
            "p90": 84,
            "p95": 70,
            "p99": 51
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
          "cacheHitRate": 0.05149190724864425,
          "streamCancellation": true,
          "throughput": {
            "p50": 68,
            "p75": 55,
            "p90": 45,
            "p95": 40,
            "p99": 32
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
          "cacheHitRate": 0.6133700185219445,
          "streamCancellation": true,
          "throughput": {
            "p50": 143,
            "p75": 109.75,
            "p90": 60,
            "p95": 39,
            "p99": 31.27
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
          "cacheHitRate": 0.0879739647012198,
          "streamCancellation": true,
          "throughput": {
            "p50": 170,
            "p75": 153,
            "p90": 129,
            "p95": 102,
            "p99": 66.72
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
          "cacheHitRate": 0.5371065537565617,
          "streamCancellation": false,
          "throughput": {
            "p50": 209,
            "p75": 162,
            "p90": 129,
            "p95": 112.5,
            "p99": 78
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
          "cacheHitRate": 0.19112724363311193,
          "streamCancellation": true,
          "throughput": {
            "p50": 54,
            "p75": 37.5,
            "p90": 27.4,
            "p95": 23.1,
            "p99": 8.46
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
          "cacheHitRate": 0.3676705317450895,
          "streamCancellation": false,
          "throughput": {
            "p50": 250,
            "p75": 154.5,
            "p90": 111,
            "p95": 89,
            "p99": 61.88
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
            "p50": 72,
            "p75": 59,
            "p90": 49,
            "p95": 41,
            "p99": 23.3
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v3.2",
      "name": "DeepSeek V3.2",
      "rank": 39,
      "volume": "237B",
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
          "cacheHitRate": 0.6437261687318813,
          "streamCancellation": false,
          "throughput": {
            "p50": 18,
            "p75": 16,
            "p90": 13,
            "p95": 11,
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
          "cacheHitRate": 0.7135473629287443,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 22,
            "p90": 18,
            "p95": 14,
            "p99": 11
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
          "cacheHitRate": 0.29843778084439,
          "streamCancellation": true,
          "throughput": {
            "p50": 29,
            "p75": 21,
            "p90": 15,
            "p95": 12,
            "p99": 7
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
          "cacheHitRate": 0.4613217826416177,
          "streamCancellation": true,
          "throughput": {
            "p50": 31,
            "p75": 21,
            "p90": 14,
            "p95": 11,
            "p99": 6.05
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "name": "Nemotron 3 Nano Omni (free)",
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
          "status": -2,
          "quantization": "unknown",
          "privacy": "train",
          "endpointId": "36402cf4-40a3-4188-b964-5625d8052cc0",
          "cacheHitRate": 0.6976694930075993,
          "streamCancellation": true,
          "throughput": {
            "p50": 57,
            "p75": 46,
            "p90": 34,
            "p95": 27,
            "p99": 14
          }
        }
      ]
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1214:tee",
      "name": "DeepSeek V4.1 Flash 1214 (TEE)",
      "rank": 41,
      "volume": "167B",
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
          "cacheHitRate": 0.9695194184373985,
          "streamCancellation": false,
          "throughput": {
            "p50": 96,
            "p75": 68,
            "p90": 46.6,
            "p95": 36,
            "p99": 22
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
          "cacheHitRate": 0.94316404236069,
          "streamCancellation": false,
          "throughput": {
            "p50": 240,
            "p75": 157,
            "p90": 100.3,
            "p95": 65.15,
            "p99": 33.43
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
          "cacheHitRate": 0.7012595974770427,
          "streamCancellation": true,
          "throughput": {
            "p50": 94,
            "p75": 66,
            "p90": 44,
            "p95": 33,
            "p99": 17.91
          }
        }
      ]
    },
    {
      "id": "openai/gpt-oss-20b",
      "name": "gpt-oss-20b",
      "rank": 42,
      "volume": "119B",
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
          "cacheHitRate": 0.13828952265730884,
          "streamCancellation": false,
          "throughput": {
            "p50": 93,
            "p75": 73,
            "p90": 53,
            "p95": 41,
            "p99": 24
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
          "cacheHitRate": 0.33079214879755325,
          "streamCancellation": true,
          "throughput": {
            "p50": 51,
            "p75": 30,
            "p90": 18,
            "p95": 15,
            "p99": 8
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
          "cacheHitRate": 0.08084965169945126,
          "streamCancellation": true,
          "throughput": {
            "p50": 74,
            "p75": 59,
            "p90": 39,
            "p95": 31,
            "p99": 21.91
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
          "cacheHitRate": 0.17094465964098057,
          "streamCancellation": true,
          "throughput": {
            "p50": 117,
            "p75": 71,
            "p90": 43,
            "p95": 35,
            "p99": 27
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
          "cacheHitRate": 0.24805558276499926,
          "streamCancellation": true,
          "throughput": {
            "p50": 130,
            "p75": 95,
            "p90": 56,
            "p95": 41,
            "p99": 23.6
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
          "cacheHitRate": 0.3368671634591342,
          "streamCancellation": true,
          "throughput": {
            "p50": 142,
            "p75": 121,
            "p90": 102,
            "p95": 92,
            "p99": 70.41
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
          "status": -2,
          "quantization": "fp8",
          "privacy": "logs",
          "endpointId": "73e031d2-12fd-49a3-8284-44d902295c23",
          "cacheHitRate": 0,
          "streamCancellation": false,
          "throughput": {
            "p50": 50,
            "p75": 30,
            "p90": 26,
            "p95": 24,
            "p99": 19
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
            "p50": 359,
            "p75": 276,
            "p90": 190.4,
            "p95": 176,
            "p99": 105.96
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
            "p75": 106,
            "p90": 88.5,
            "p95": 77,
            "p99": 55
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
          "cacheHitRate": 0.6293703464954824,
          "streamCancellation": false,
          "throughput": {
            "p50": 692.5,
            "p75": 527,
            "p90": 376,
            "p95": 281,
            "p99": 168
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
          "cacheHitRate": 0.3658509780176713,
          "streamCancellation": false,
          "throughput": {
            "p50": 237,
            "p75": 203,
            "p90": 169.4,
            "p95": 145.2,
            "p99": 114.64
          }
        }
      ]
    },
    {
      "id": "prime-intellect/intellect-4:free",
      "name": "INTELLECT-4 (free)",
      "rank": 43,
      "volume": "111B",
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
          "cacheHitRate": 0.7932068280035122,
          "streamCancellation": false,
          "throughput": {
            "p50": 156,
            "p75": 122,
            "p90": 81,
            "p95": 56,
            "p99": 26
          }
        }
      ]
    },
    {
      "id": "prime-intellect/intellect-4",
      "name": "INTELLECT-4",
      "rank": 44,
      "volume": "108B",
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
          "cacheHitRate": 0.9179973668321424,
          "streamCancellation": false,
          "throughput": {
            "p50": 155,
            "p75": 136,
            "p90": 124,
            "p95": 112,
            "p99": 71.87
          }
        }
      ]
    },
    {
      "id": "mistralai/mistral-large-4-0",
      "name": "Mistral Large 4",
      "rank": 45,
      "volume": "97.3B",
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
          "cacheHitRate": 0.8657164659350073,
          "streamCancellation": false,
          "throughput": {
            "p50": 100,
            "p75": 79,
            "p90": 56,
            "p95": 45,
            "p99": 30.26
          }
        }
      ]
    },
    {
      "id": "liquid/lfm-3-1.7b:free",
      "name": "LFM3-1.7B (free)",
      "rank": 46,
      "volume": "84.9B",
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
          "cacheHitRate": 0.3588639288594058,
          "streamCancellation": true,
          "throughput": {
            "p50": 139,
            "p75": 97,
            "p90": 59,
            "p95": 40,
            "p99": 19
          }
        }
      ]
    },
    {
      "id": "moonshotai/kimi-k2.6",
      "name": "Kimi K2.6",
      "rank": 47,
      "volume": "77B",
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
          "cacheHitRate": 0.5752467149636096,
          "streamCancellation": true,
          "throughput": {
            "p50": 24,
            "p75": 21,
            "p90": 18,
            "p95": 17,
            "p99": 13
          }
        },
        {
          "provider": "Inceptron",
          "tag": "inceptron/int4",
          "tier": null,
          "rates": [
            0.57,
            0.15,
            3.41
          ],
          "status": 0,
          "quantization": "int4",
          "privacy": "private",
          "endpointId": "9bdd7d54-5cfa-4fa8-988b-345ef4b9fd68",
          "cacheHitRate": 0.547274042024363,
          "streamCancellation": false,
          "throughput": {
            "p50": 112,
            "p75": 80,
            "p90": 59.8,
            "p95": 47,
            "p99": 28.52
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
          "cacheHitRate": 0.6684727982019013,
          "streamCancellation": true,
          "throughput": {
            "p50": 25,
            "p75": 15.5,
            "p90": 12,
            "p95": 11,
            "p99": 7.78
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
          "cacheHitRate": 0.6470517961930157,
          "streamCancellation": true,
          "throughput": {
            "p50": 99,
            "p75": 79,
            "p90": 58,
            "p95": 45.95,
            "p99": 28.19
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
          "cacheHitRate": 0.5668615013782251,
          "streamCancellation": true,
          "throughput": {
            "p50": 76,
            "p75": 65,
            "p90": 55,
            "p95": 50,
            "p99": 37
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
          "cacheHitRate": 0.6514674283070581,
          "streamCancellation": true,
          "throughput": {
            "p50": 53,
            "p75": 32,
            "p90": 27.6,
            "p95": 18.4,
            "p99": 11.4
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
          "cacheHitRate": 0.8121156266775225,
          "streamCancellation": true,
          "throughput": {
            "p50": 90,
            "p75": 54,
            "p90": 41,
            "p95": 35.5,
            "p99": 26.5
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
          "cacheHitRate": 0.4727667275312688,
          "streamCancellation": false,
          "throughput": {
            "p50": 24,
            "p75": 22,
            "p90": 20,
            "p95": 18,
            "p99": 14.6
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
          "cacheHitRate": 0.45128960489778636,
          "streamCancellation": true,
          "throughput": {
            "p50": 128,
            "p75": 87,
            "p90": 49,
            "p95": 35,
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
          "cacheHitRate": 0.7546471389569093,
          "streamCancellation": true,
          "throughput": {
            "p50": 37,
            "p75": 32,
            "p90": 27,
            "p95": 24,
            "p99": 18.92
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
          "cacheHitRate": 0.5355856647405925,
          "streamCancellation": true,
          "throughput": {
            "p50": 39,
            "p75": 24,
            "p90": 17.8,
            "p95": 12,
            "p99": 10
          }
        }
      ]
    },
    {
      "id": "qwen/qwen3.5-9b",
      "name": "Qwen3.5-9B",
      "rank": 48,
      "volume": "68.4B",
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
          "cacheHitRate": 0.037524949278000784,
          "streamCancellation": false,
          "throughput": {
            "p50": 143,
            "p75": 98,
            "p90": 61,
            "p95": 39.6,
            "p99": 19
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
          "cacheHitRate": 0.0863047466009528,
          "streamCancellation": false,
          "throughput": {
            "p50": 72,
            "p75": 57,
            "p90": 28,
            "p95": 6,
            "p99": 1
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
            "p50": 73,
            "p75": 52.75,
            "p90": 45,
            "p95": 39,
            "p99": 29.81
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
          "cacheHitRate": 0.1267917526801808,
          "streamCancellation": false,
          "throughput": {
            "p50": 124,
            "p75": 61,
            "p90": 27,
            "p95": 16,
            "p99": 9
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
            "p50": 38,
            "p75": 28.75,
            "p90": 16.1,
            "p95": 12,
            "p99": 6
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
            "p50": 97.5,
            "p75": 75,
            "p90": 66,
            "p95": 60.05,
            "p99": 54.42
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
          "cacheHitRate": 0.1825289949942972,
          "streamCancellation": true,
          "throughput": {
            "p50": 122,
            "p75": 98,
            "p90": 60,
            "p95": 42,
            "p99": 16.98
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
            "p50": 92,
            "p75": 74,
            "p90": 61.5,
            "p95": 59,
            "p99": 51.6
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
          "cacheHitRate": 0.06565473822237297,
          "streamCancellation": false,
          "throughput": {
            "p50": 222,
            "p75": 151,
            "p90": 72,
            "p95": 39,
            "p99": 23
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
          "cacheHitRate": 0.284499289416267,
          "streamCancellation": true,
          "throughput": {
            "p50": 105,
            "p75": 79,
            "p90": 60.9,
            "p95": 49,
            "p99": 31.79
          }
        }
      ]
    },
    {
      "id": "nvidia/nemotron-3.5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "rank": 49,
      "volume": "52.9B",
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
          "cacheHitRate": 0.78369496203636,
          "streamCancellation": false,
          "throughput": {
            "p50": 39,
            "p75": 30,
            "p90": 23.2,
            "p95": 19,
            "p99": 17.72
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
          "cacheHitRate": 0.8996578072750812,
          "streamCancellation": true,
          "throughput": {
            "p50": 181,
            "p75": 132,
            "p90": 86,
            "p95": 68,
            "p99": 38.84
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
          "cacheHitRate": 0.31892292023564345,
          "streamCancellation": false,
          "throughput": {
            "p50": 71,
            "p75": 64,
            "p90": 54,
            "p95": 48,
            "p99": 34.84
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
          "cacheHitRate": 0.9090405367242049,
          "streamCancellation": true,
          "throughput": {
            "p50": 332,
            "p75": 249.5,
            "p90": 143,
            "p95": 97,
            "p99": 67.1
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
          "cacheHitRate": 0.9022620946730258,
          "streamCancellation": false,
          "throughput": {
            "p50": 264,
            "p75": 180.75,
            "p90": 103,
            "p95": 83,
            "p99": 51.21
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
          "cacheHitRate": 0.023015467603849534,
          "streamCancellation": true,
          "throughput": {
            "p50": 178,
            "p75": 136,
            "p90": 99.2,
            "p95": 85.1,
            "p99": 60.3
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
          "cacheHitRate": 0.7397321868080036,
          "streamCancellation": true,
          "throughput": {
            "p50": 320,
            "p75": 153,
            "p90": 86,
            "p95": 69,
            "p99": 38.91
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
          "cacheHitRate": 0.1617631869221392,
          "streamCancellation": true,
          "throughput": {
            "p50": 225,
            "p75": 157,
            "p90": 115,
            "p95": 92,
            "p99": 51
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
          "cacheHitRate": 0.5549758548987469,
          "streamCancellation": true,
          "throughput": {
            "p50": 399,
            "p75": 311,
            "p90": 179.3,
            "p95": 104.3,
            "p99": 60.33
          }
        }
      ]
    },
    {
      "id": "meta/muse-spark-open",
      "name": "Muse Spark Open",
      "rank": 50,
      "volume": "51.1B",
      "endpoints": [
        {
          "provider": "Modal",
          "tag": "modal",
          "tier": null,
          "rates": [
            1.25,
            0.15,
            4.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "9ada1928-cfa6-495d-9f13-5eaca58b041f",
          "cacheHitRate": 0.6830258468857353,
          "streamCancellation": true,
          "throughput": {
            "p50": 137,
            "p75": 114,
            "p90": 100.4,
            "p95": 95,
            "p99": 65.54
          }
        },
        {
          "provider": "Together",
          "tag": "together",
          "tier": null,
          "rates": [
            1.25,
            0.15,
            4.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "f430128a-1660-4b33-9823-02498513bb5a",
          "cacheHitRate": 0.9348002315040191,
          "streamCancellation": true,
          "throughput": {
            "p50": 135,
            "p75": 98,
            "p90": 73.2,
            "p95": 53.6,
            "p99": 10.96
          }
        },
        {
          "provider": "Fireworks",
          "tag": "fireworks",
          "tier": null,
          "rates": [
            1.25,
            0.15,
            4.25
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "8d4bf3a3-81ba-4284-a631-695182cf5e2d",
          "cacheHitRate": 0.7418087081600839,
          "streamCancellation": true,
          "throughput": {
            "p50": 179,
            "p75": 148.5,
            "p90": 113.6,
            "p95": 82.8,
            "p99": 40.84
          }
        },
        {
          "provider": "BaseTen",
          "tag": "baseten/fp4",
          "tier": null,
          "rates": [
            1.25,
            0.15,
            4.25
          ],
          "status": 0,
          "quantization": "fp4",
          "privacy": "private",
          "endpointId": "2523f926-ac6d-405d-82d3-3313aad1336f",
          "cacheHitRate": 0.3383933247830054,
          "streamCancellation": true,
          "throughput": {
            "p50": 186,
            "p75": 156,
            "p90": 133,
            "p95": 116,
            "p99": 84
          }
        },
        {
          "provider": "Together",
          "tag": "together/us",
          "tier": null,
          "rates": [
            1.5625,
            0.1875,
            5.3125
          ],
          "status": 0,
          "quantization": "unknown",
          "privacy": "private",
          "endpointId": "4d0a612f-1cfb-41d6-89a5-e34a2f962c41",
          "cacheHitRate": 0.8594597491966175,
          "streamCancellation": true,
          "throughput": {
            "p50": 115.5,
            "p75": 82.5,
            "p90": 50.6,
            "p95": 39.7,
            "p99": 18.12
          }
        }
      ]
    }
  ],
  "refreshedAt": "2026-12-28T02:01:09.301Z"
};
