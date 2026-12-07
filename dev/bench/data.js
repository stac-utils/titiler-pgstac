window.BENCHMARK_DATA = {
  "lastUpdate": 1796632466545,
  "repoUrl": "https://github.com/stac-utils/titiler-pgstac",
  "entries": {
    "TiTiler-pgSTAC Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30a21ecbd3ef78fc04332dbb620f40694dfd137c",
          "message": "Merge pull request #102 from stac-utils/addBenchmark\n\nadd simple benchmark",
          "timestamp": "2023-06-08T19:04:34+02:00",
          "tree_id": "fdd23c647bf81bac9c75c40a06e7e6f5c40e5e3d",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/30a21ecbd3ef78fc04332dbb620f40694dfd137c"
        },
        "date": 1686244205523,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.836427762281342,
            "unit": "iter/sec",
            "range": "stddev: 0.004751084014841288",
            "extra": "mean: 352.5561317999859 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.917599503984506,
            "unit": "iter/sec",
            "range": "stddev: 0.007658743672032181",
            "extra": "mean: 168.9874414999982 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.267368168204441,
            "unit": "iter/sec",
            "range": "stddev: 0.0058431185355074305",
            "extra": "mean: 137.60139528572577 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.068761581061713,
            "unit": "iter/sec",
            "range": "stddev: 0.0011903244145160692",
            "extra": "mean: 66.3624541818215 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.54597228552386,
            "unit": "iter/sec",
            "range": "stddev: 0.003797368674634331",
            "extra": "mean: 48.67133986667417 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 19.537290109263058,
            "unit": "iter/sec",
            "range": "stddev: 0.002932352142793612",
            "extra": "mean: 51.18417111111424 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.792929326977454,
            "unit": "iter/sec",
            "range": "stddev: 0.005404172069647886",
            "extra": "mean: 56.20210037499618 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "3952b81efb3bbdb343db3f3925b069469fe3b83a",
          "message": "publish docker",
          "timestamp": "2023-06-08T20:12:21+02:00",
          "tree_id": "b1a3496353b789c87afb88badc901f1bee3560ed",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/3952b81efb3bbdb343db3f3925b069469fe3b83a"
        },
        "date": 1686248240101,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.8689126631485315,
            "unit": "iter/sec",
            "range": "stddev: 0.005216384016774406",
            "extra": "mean: 348.5641138000119 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.074991013417379,
            "unit": "iter/sec",
            "range": "stddev: 0.004006033948614887",
            "extra": "mean: 164.60929700000784 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.384512260469682,
            "unit": "iter/sec",
            "range": "stddev: 0.0018443344808471232",
            "extra": "mean: 135.41855775000045 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.445866460293967,
            "unit": "iter/sec",
            "range": "stddev: 0.0027737597263819426",
            "extra": "mean: 64.74224042857405 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 21.67631924723492,
            "unit": "iter/sec",
            "range": "stddev: 0.003800665136358353",
            "extra": "mean: 46.13329359999909 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.12482961524685,
            "unit": "iter/sec",
            "range": "stddev: 0.0029632115097030683",
            "extra": "mean: 49.68986168421452 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.521442344075286,
            "unit": "iter/sec",
            "range": "stddev: 0.004576092395664916",
            "extra": "mean: 53.991475470585264 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "62aec6a64427f4909d66b05534260fde2db13932",
          "message": "fix name",
          "timestamp": "2023-06-08T20:20:51+02:00",
          "tree_id": "7824df3354d8ba55aa88640304b664bf886504e3",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/62aec6a64427f4909d66b05534260fde2db13932"
        },
        "date": 1686248801741,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.373412498133809,
            "unit": "iter/sec",
            "range": "stddev: 0.007715098733043546",
            "extra": "mean: 421.3342605999969 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 4.856247021924921,
            "unit": "iter/sec",
            "range": "stddev: 0.007761471437185086",
            "extra": "mean: 205.92033219999166 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.141078901198113,
            "unit": "iter/sec",
            "range": "stddev: 0.00484299147272101",
            "extra": "mean: 162.83783616668757 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 12.673483139002064,
            "unit": "iter/sec",
            "range": "stddev: 0.005430939955922097",
            "extra": "mean: 78.9049063333304 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 17.657737639989207,
            "unit": "iter/sec",
            "range": "stddev: 0.005733009206104463",
            "extra": "mean: 56.63239653846229 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.76821191880671,
            "unit": "iter/sec",
            "range": "stddev: 0.00552982023967614",
            "extra": "mean: 59.63665087500658 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.243951005882336,
            "unit": "iter/sec",
            "range": "stddev: 0.0057357263388900384",
            "extra": "mean: 65.59979099999207 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b176727e847f892231660377d5229f16d57ff789",
          "message": "Merge pull request #103 from charalamm/patch-1\n\nAdd required dependencies for demo notebook",
          "timestamp": "2023-06-09T14:53:02+02:00",
          "tree_id": "864ef654e1cc1773011f2a8683c89d50e9f10b45",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/b176727e847f892231660377d5229f16d57ff789"
        },
        "date": 1686315505095,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.5070024413901737,
            "unit": "iter/sec",
            "range": "stddev: 0.008836828279008382",
            "extra": "mean: 398.8827388000004 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.097253335559231,
            "unit": "iter/sec",
            "range": "stddev: 0.01103327559318889",
            "extra": "mean: 196.18408860000045 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.2613379002251595,
            "unit": "iter/sec",
            "range": "stddev: 0.005228575425339361",
            "extra": "mean: 159.71027533333407 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 13.09157278604271,
            "unit": "iter/sec",
            "range": "stddev: 0.0038222967940035753",
            "extra": "mean: 76.38501625000534 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 18.556870956114302,
            "unit": "iter/sec",
            "range": "stddev: 0.0045818700674059975",
            "extra": "mean: 53.88839542856821 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.377877236533855,
            "unit": "iter/sec",
            "range": "stddev: 0.0036751510654468326",
            "extra": "mean: 57.544427687501454 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.437570637756767,
            "unit": "iter/sec",
            "range": "stddev: 0.0037015064515485857",
            "extra": "mean: 64.77703153333134 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3abc5df15ed0425b7b5abf7218d8afbf133bf7f1",
          "message": "Merge pull request #104 from stac-utils/FixTemplateName\n\nupdate titiler and fix template name",
          "timestamp": "2023-06-21T10:24:47+02:00",
          "tree_id": "e69659093b1c3e0f2e93ab223ba2c414594d6bc9",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/3abc5df15ed0425b7b5abf7218d8afbf133bf7f1"
        },
        "date": 1687336174225,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.975981790781622,
            "unit": "iter/sec",
            "range": "stddev: 0.004622722818727696",
            "extra": "mean: 336.02356140000325 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.251995402482495,
            "unit": "iter/sec",
            "range": "stddev: 0.00499436284787555",
            "extra": "mean: 159.94893400000385 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.444703837424361,
            "unit": "iter/sec",
            "range": "stddev: 0.0032860658917885314",
            "extra": "mean: 134.3236778571395 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.65304992682078,
            "unit": "iter/sec",
            "range": "stddev: 0.0038199177565773007",
            "extra": "mean: 63.88531338461689 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.406851090107544,
            "unit": "iter/sec",
            "range": "stddev: 0.0018802023739444083",
            "extra": "mean: 44.629207200001986 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.617073703619738,
            "unit": "iter/sec",
            "range": "stddev: 0.003363616482584565",
            "extra": "mean: 48.503488631581604 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.8702325120234,
            "unit": "iter/sec",
            "range": "stddev: 0.00292692913263053",
            "extra": "mean: 52.99351766666563 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "5f7e221cc2a456732a8cfd4b42713ddeb19032bb",
          "message": "Bump version: 0.4.0 → 0.4.1",
          "timestamp": "2023-06-21T10:25:06+02:00",
          "tree_id": "bd792663611e60810e4419c180df03a559dd0947",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/5f7e221cc2a456732a8cfd4b42713ddeb19032bb"
        },
        "date": 1687336289409,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.995069658892925,
            "unit": "iter/sec",
            "range": "stddev: 0.005185215285954201",
            "extra": "mean: 333.88205079999125 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.169577703758325,
            "unit": "iter/sec",
            "range": "stddev: 0.006003686868924205",
            "extra": "mean: 162.08564799999672 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.450681247931083,
            "unit": "iter/sec",
            "range": "stddev: 0.0021061648212365447",
            "extra": "mean: 134.21591485713893 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.774908844991838,
            "unit": "iter/sec",
            "range": "stddev: 0.0037614629889906152",
            "extra": "mean: 63.39180846154154 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.624423204894203,
            "unit": "iter/sec",
            "range": "stddev: 0.002021198306675405",
            "extra": "mean: 44.20002185000129 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.078244641517344,
            "unit": "iter/sec",
            "range": "stddev: 0.003718069148524975",
            "extra": "mean: 47.44228074999768 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.476961161972998,
            "unit": "iter/sec",
            "range": "stddev: 0.0029570836470616535",
            "extra": "mean: 51.34271161111156 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "d4a058f26a0b8ff86de077aca505e0f9c2940070",
          "message": "fix tag",
          "timestamp": "2023-06-21T10:51:00+02:00",
          "tree_id": "81372185ec645a50ba056d71103045f45ffdf280",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/d4a058f26a0b8ff86de077aca505e0f9c2940070"
        },
        "date": 1687339229660,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.739122684970989,
            "unit": "iter/sec",
            "range": "stddev: 0.01303936245687109",
            "extra": "mean: 365.0803979999864 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.836691621396926,
            "unit": "iter/sec",
            "range": "stddev: 0.005282717440124118",
            "extra": "mean: 171.32993566664823 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.253256728331996,
            "unit": "iter/sec",
            "range": "stddev: 0.0041183495076076585",
            "extra": "mean: 137.86910314285348 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 14.802984688122168,
            "unit": "iter/sec",
            "range": "stddev: 0.0017136194636239476",
            "extra": "mean: 67.55394409090988 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.737799274904706,
            "unit": "iter/sec",
            "range": "stddev: 0.004073547360059846",
            "extra": "mean: 48.22112446667006 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 19.537377244581183,
            "unit": "iter/sec",
            "range": "stddev: 0.0031587750329522503",
            "extra": "mean: 51.1839428333379 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.837801827031083,
            "unit": "iter/sec",
            "range": "stddev: 0.005042955163693067",
            "extra": "mean: 56.06071923529378 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "ba8bfc3bfca22b5051c4d68258cf36b09182fa44",
          "message": "update logo",
          "timestamp": "2023-07-19T08:10:23+02:00",
          "tree_id": "cbeda90d4ce70b6f4a3f6818e150d8c4072233de",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/ba8bfc3bfca22b5051c4d68258cf36b09182fa44"
        },
        "date": 1689747386440,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.8021463477085704,
            "unit": "iter/sec",
            "range": "stddev: 0.006314087955665145",
            "extra": "mean: 356.86929799999234 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.825609075730566,
            "unit": "iter/sec",
            "range": "stddev: 0.006537294650032025",
            "extra": "mean: 171.65587099999394 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.110696911886813,
            "unit": "iter/sec",
            "range": "stddev: 0.002057245982981864",
            "extra": "mean: 140.63319142858128 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.229474562595243,
            "unit": "iter/sec",
            "range": "stddev: 0.0019208748160136095",
            "extra": "mean: 65.66214716665779 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 21.16262128402774,
            "unit": "iter/sec",
            "range": "stddev: 0.0020577251415012784",
            "extra": "mean: 47.25312552631366 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.04534539874118,
            "unit": "iter/sec",
            "range": "stddev: 0.003509918072616615",
            "extra": "mean: 49.88689294736715 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.367561096159044,
            "unit": "iter/sec",
            "range": "stddev: 0.0028966000905907446",
            "extra": "mean: 54.44380964705849 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c5707d1dea39c081c3bf2a4df02e2cf4430ba022",
          "message": "Merge pull request #107 from stac-utils/updateTiTiler0.12\n\nupdate to titiler 0.12",
          "timestamp": "2023-07-19T11:32:27+02:00",
          "tree_id": "04b993024a8b06739528d0aa350d741b929fc77b",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/c5707d1dea39c081c3bf2a4df02e2cf4430ba022"
        },
        "date": 1689759425861,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.034431760914126,
            "unit": "iter/sec",
            "range": "stddev: 0.006349316001549449",
            "extra": "mean: 329.5509930000037 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.363395603599091,
            "unit": "iter/sec",
            "range": "stddev: 0.0035602935549318452",
            "extra": "mean: 157.148802666678 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.584837092626998,
            "unit": "iter/sec",
            "range": "stddev: 0.002314822863775267",
            "extra": "mean: 131.8419878750028 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.688431403678837,
            "unit": "iter/sec",
            "range": "stddev: 0.0028435205199221626",
            "extra": "mean: 59.92174913332823 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 23.032409983318857,
            "unit": "iter/sec",
            "range": "stddev: 0.0032555700693981775",
            "extra": "mean: 43.41708057143158 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.630438702890437,
            "unit": "iter/sec",
            "range": "stddev: 0.0028860472544148482",
            "extra": "mean: 46.23114740000034 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.711451019405104,
            "unit": "iter/sec",
            "range": "stddev: 0.002639221718564341",
            "extra": "mean: 50.73193236842593 msec\nrounds: 19"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0397ffaa71be9201edba191efeeb9d297893f50d",
          "message": "Merge pull request #108 from stac-utils/removeStacPydantic\n\nremove stac-pydantic",
          "timestamp": "2023-07-19T12:02:21+02:00",
          "tree_id": "af32f61b17eef1a0ff1a92115c1e772e86ddc173",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/0397ffaa71be9201edba191efeeb9d297893f50d"
        },
        "date": 1689761248474,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.996231446153499,
            "unit": "iter/sec",
            "range": "stddev: 0.006056098751216021",
            "extra": "mean: 333.75258820001363 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.17571297901256,
            "unit": "iter/sec",
            "range": "stddev: 0.006415378161702739",
            "extra": "mean: 161.9246236666735 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.604638874905728,
            "unit": "iter/sec",
            "range": "stddev: 0.00260429014628532",
            "extra": "mean: 131.498683428593 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.401406860702224,
            "unit": "iter/sec",
            "range": "stddev: 0.003095725744893265",
            "extra": "mean: 60.97037946153268 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 23.113233127997486,
            "unit": "iter/sec",
            "range": "stddev: 0.0021509103629107915",
            "extra": "mean: 43.26525823809052 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.446613599521942,
            "unit": "iter/sec",
            "range": "stddev: 0.002398304202795905",
            "extra": "mean: 46.62740788234701 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.546380947657823,
            "unit": "iter/sec",
            "range": "stddev: 0.002505596890127138",
            "extra": "mean: 51.16036583333994 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2de7ce042dd026e72643a58a4255cfc0727053dd",
          "message": "Merge pull request #111 from stac-utils/newApiDocsUrl\n\nchange openapi/docs url and update landing page",
          "timestamp": "2023-07-19T16:33:07+02:00",
          "tree_id": "bd95fe5e8ad7d0e0b3cd2c82f2ba81515162137b",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/2de7ce042dd026e72643a58a4255cfc0727053dd"
        },
        "date": 1689777468607,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.961546276808463,
            "unit": "iter/sec",
            "range": "stddev: 0.0053465609805415",
            "extra": "mean: 337.6614466000035 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.289423188347091,
            "unit": "iter/sec",
            "range": "stddev: 0.003792262593562554",
            "extra": "mean: 158.9970924285678 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.513652689664234,
            "unit": "iter/sec",
            "range": "stddev: 0.008734714204102944",
            "extra": "mean: 133.09105987499237 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.253358038579997,
            "unit": "iter/sec",
            "range": "stddev: 0.0035068863107501863",
            "extra": "mean: 61.525747333341016 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.170751492386643,
            "unit": "iter/sec",
            "range": "stddev: 0.003911057086868247",
            "extra": "mean: 45.104470200001856 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.786124336365873,
            "unit": "iter/sec",
            "range": "stddev: 0.0027635383414914136",
            "extra": "mean: 45.900775399999816 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.41598555649909,
            "unit": "iter/sec",
            "range": "stddev: 0.0024858474043812566",
            "extra": "mean: 51.503952611113846 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "b5867579bd6c3ad4a9e5581551fed3ba7a6a2b8a",
          "message": "update logos",
          "timestamp": "2023-07-19T18:51:49+02:00",
          "tree_id": "1834d936e90544710b12e8ea4c460e5fcd8bcee4",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/b5867579bd6c3ad4a9e5581551fed3ba7a6a2b8a"
        },
        "date": 1689785827791,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.6627185197163636,
            "unit": "iter/sec",
            "range": "stddev: 0.011215616256177686",
            "extra": "mean: 375.55603140001494 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.712637417088481,
            "unit": "iter/sec",
            "range": "stddev: 0.0049600408757167974",
            "extra": "mean: 175.0504936666649 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.768170812990961,
            "unit": "iter/sec",
            "range": "stddev: 0.012971334512408237",
            "extra": "mean: 147.75040814285896 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 13.720310209128648,
            "unit": "iter/sec",
            "range": "stddev: 0.0050642845988278975",
            "extra": "mean: 72.88464945454817 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 18.084000437794664,
            "unit": "iter/sec",
            "range": "stddev: 0.0062587210932812274",
            "extra": "mean: 55.29749921428057 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 18.16192136767742,
            "unit": "iter/sec",
            "range": "stddev: 0.005211363671565577",
            "extra": "mean: 55.0602538000021 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 16.89887629094771,
            "unit": "iter/sec",
            "range": "stddev: 0.0035315529850574374",
            "extra": "mean: 59.17553231250494 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51dfe43a5d997d5002cde3960098f10e2710dbb8",
          "message": "Merge pull request #112 from stac-utils/LandingPage\n\nadd landing page",
          "timestamp": "2023-07-19T19:57:25+02:00",
          "tree_id": "2d06cbcdcbb7d897389ba46afc95ce266452e6bb",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/51dfe43a5d997d5002cde3960098f10e2710dbb8"
        },
        "date": 1689789747240,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.1725708735885716,
            "unit": "iter/sec",
            "range": "stddev: 0.01236151918647516",
            "extra": "mean: 460.2841785999999 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 4.537626463286613,
            "unit": "iter/sec",
            "range": "stddev: 0.012053151157960044",
            "extra": "mean: 220.37953279999556 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 5.618077669798333,
            "unit": "iter/sec",
            "range": "stddev: 0.014854275966249924",
            "extra": "mean: 177.9968271666661 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 11.830966189137149,
            "unit": "iter/sec",
            "range": "stddev: 0.005536240703839256",
            "extra": "mean: 84.52395045454284 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 15.716737088196846,
            "unit": "iter/sec",
            "range": "stddev: 0.005837632317882279",
            "extra": "mean: 63.62643813333194 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 15.627299768780256,
            "unit": "iter/sec",
            "range": "stddev: 0.0066831342638640065",
            "extra": "mean: 63.99058153333499 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 14.079614206341812,
            "unit": "iter/sec",
            "range": "stddev: 0.004228211035092095",
            "extra": "mean: 71.02467335714176 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b48732c97f6ea1b5e19c0cdc832f0bd26cf5cffd",
          "message": "Merge pull request #113 from stac-utils/FastAPILifespan\n\nFastAPI lifespan",
          "timestamp": "2023-07-20T11:34:26+02:00",
          "tree_id": "3cd9af9ad2a2fc0149f871054850dd7a4e871ef3",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/b48732c97f6ea1b5e19c0cdc832f0bd26cf5cffd"
        },
        "date": 1689845945150,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.9388076498681914,
            "unit": "iter/sec",
            "range": "stddev: 0.005156799989343685",
            "extra": "mean: 340.27405639999984 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.035702356400411,
            "unit": "iter/sec",
            "range": "stddev: 0.005207587434237345",
            "extra": "mean: 165.68080083332384 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.34122806202458,
            "unit": "iter/sec",
            "range": "stddev: 0.0030537638453376386",
            "extra": "mean: 136.21699142857275 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.63322751209617,
            "unit": "iter/sec",
            "range": "stddev: 0.003919426847718255",
            "extra": "mean: 63.966317846155086 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.202403628410224,
            "unit": "iter/sec",
            "range": "stddev: 0.002663377367138882",
            "extra": "mean: 45.04016847619141 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.63116585279347,
            "unit": "iter/sec",
            "range": "stddev: 0.0026876415603388957",
            "extra": "mean: 48.47035824999679 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.93757235375665,
            "unit": "iter/sec",
            "range": "stddev: 0.0021905702322014197",
            "extra": "mean: 52.80507877777848 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "280fea21e32c9d8fe3e4e69745df27fa1093db35",
          "message": "Bump version: 0.4.1 → 0.5.0",
          "timestamp": "2023-07-20T12:41:41+02:00",
          "tree_id": "421b429ec5d141fcbfb8214eb5a019c33d88ae70",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/280fea21e32c9d8fe3e4e69745df27fa1093db35"
        },
        "date": 1689850071790,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.86281541136775,
            "unit": "iter/sec",
            "range": "stddev: 0.0090340497981933",
            "extra": "mean: 349.30648900001415 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.14721045137554,
            "unit": "iter/sec",
            "range": "stddev: 0.007500534272133854",
            "extra": "mean: 162.67541316667197 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.366458945889119,
            "unit": "iter/sec",
            "range": "stddev: 0.005107220371479777",
            "extra": "mean: 135.75043414285963 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.501332456381403,
            "unit": "iter/sec",
            "range": "stddev: 0.004072482901278997",
            "extra": "mean: 64.51058338461297 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.476180435113456,
            "unit": "iter/sec",
            "range": "stddev: 0.0030196050516694884",
            "extra": "mean: 44.49154530000783 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.699524662944935,
            "unit": "iter/sec",
            "range": "stddev: 0.004586866126104419",
            "extra": "mean: 48.31028810000362 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.519383175565512,
            "unit": "iter/sec",
            "range": "stddev: 0.004624631585999585",
            "extra": "mean: 53.99747877777057 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10e3906cebe0946612aa42c6f7555c8ba6cda2ab",
          "message": "Merge pull request #116 from stac-utils/dotEnv\n\nadd missing python-dotenv",
          "timestamp": "2023-08-03T16:29:32+02:00",
          "tree_id": "87868adda7c2230aa69f7ac384281c0faf204e17",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/10e3906cebe0946612aa42c6f7555c8ba6cda2ab"
        },
        "date": 1691073255476,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.4746714420671814,
            "unit": "iter/sec",
            "range": "stddev: 0.021343518322204193",
            "extra": "mean: 404.09404780000386 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.541887788589747,
            "unit": "iter/sec",
            "range": "stddev: 0.006294938997445834",
            "extra": "mean: 180.4439278000018 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.938120548320658,
            "unit": "iter/sec",
            "range": "stddev: 0.004442424298883562",
            "extra": "mean: 144.1312518333291 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 14.859573832474306,
            "unit": "iter/sec",
            "range": "stddev: 0.004832504620216971",
            "extra": "mean: 67.29668100000197 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 21.317599535071906,
            "unit": "iter/sec",
            "range": "stddev: 0.004140464970842513",
            "extra": "mean: 46.90959685000138 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 19.367600167205627,
            "unit": "iter/sec",
            "range": "stddev: 0.005038553714810359",
            "extra": "mean: 51.63262311111004 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.332209768372383,
            "unit": "iter/sec",
            "range": "stddev: 0.0032958483294578318",
            "extra": "mean: 54.54879758823448 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "50e37883ffe12cc739467f25d370c00672fe9070",
          "message": "Bump version: 0.5.0 → 0.5.1",
          "timestamp": "2023-08-03T16:29:57+02:00",
          "tree_id": "da56ebb270bb095a3aa0da105acb224f35dac16f",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/50e37883ffe12cc739467f25d370c00672fe9070"
        },
        "date": 1691073314763,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.879286468771433,
            "unit": "iter/sec",
            "range": "stddev: 0.013211996095400262",
            "extra": "mean: 347.3082692000048 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.271762742326072,
            "unit": "iter/sec",
            "range": "stddev: 0.0028823049952351474",
            "extra": "mean: 159.4448070000046 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.526708376491893,
            "unit": "iter/sec",
            "range": "stddev: 0.003408155377725737",
            "extra": "mean: 132.8602026250003 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.249805583264287,
            "unit": "iter/sec",
            "range": "stddev: 0.00275905982552561",
            "extra": "mean: 61.539197799997204 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.3125802151195,
            "unit": "iter/sec",
            "range": "stddev: 0.0032480028098055423",
            "extra": "mean: 44.81776604762087 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.44334980563837,
            "unit": "iter/sec",
            "range": "stddev: 0.0025415738384909734",
            "extra": "mean: 48.915662526314314 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.560572752896785,
            "unit": "iter/sec",
            "range": "stddev: 0.0021054096105115982",
            "extra": "mean: 53.87764770588386 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89c3a3b5ca680cc66a9ca245e4baabacd60abe3d",
          "message": "Merge pull request #119 from zacharyDez/patch-1\n\nUpdate README.md",
          "timestamp": "2023-08-30T10:04:41+02:00",
          "tree_id": "506602585490a537d9fffbba1c47a5bf1b2d5568",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/89c3a3b5ca680cc66a9ca245e4baabacd60abe3d"
        },
        "date": 1693382973446,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.7324275979969377,
            "unit": "iter/sec",
            "range": "stddev: 0.012707413563187202",
            "extra": "mean: 365.97493040001154 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.7592581706884785,
            "unit": "iter/sec",
            "range": "stddev: 0.006559341046244687",
            "extra": "mean: 173.63347333332987 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.7409855508662115,
            "unit": "iter/sec",
            "range": "stddev: 0.0031443021459517475",
            "extra": "mean: 148.346260714281 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 14.719145207961454,
            "unit": "iter/sec",
            "range": "stddev: 0.0023848260989555235",
            "extra": "mean: 67.93872781818261 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.707433975422173,
            "unit": "iter/sec",
            "range": "stddev: 0.005004999927710939",
            "extra": "mean: 48.291835733336555 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 19.325711895730628,
            "unit": "iter/sec",
            "range": "stddev: 0.004370471954448542",
            "extra": "mean: 51.74453626315917 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.726585997318097,
            "unit": "iter/sec",
            "range": "stddev: 0.002499185487412704",
            "extra": "mean: 56.4124417499959 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4b9da631bf944b2f618aba6dfa8f582841d482c9",
          "message": "Merge pull request #120 from stac-utils/LayerLinks\n\nadd tilejson links for layers",
          "timestamp": "2023-08-31T15:46:56+02:00",
          "tree_id": "d0247a275701b3bc15e7c9245ef65143166ddad9",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/4b9da631bf944b2f618aba6dfa8f582841d482c9"
        },
        "date": 1693489928151,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.442886073566027,
            "unit": "iter/sec",
            "range": "stddev: 0.020980969112838893",
            "extra": "mean: 409.35187720000386 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 4.933284558540893,
            "unit": "iter/sec",
            "range": "stddev: 0.009481510623495136",
            "extra": "mean: 202.70470680000017 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.110388568978248,
            "unit": "iter/sec",
            "range": "stddev: 0.004319548589850206",
            "extra": "mean: 163.65571333333642 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 12.924497319366687,
            "unit": "iter/sec",
            "range": "stddev: 0.0059301780839550915",
            "extra": "mean: 77.37244825000289 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 17.477697256710208,
            "unit": "iter/sec",
            "range": "stddev: 0.00606105207525253",
            "extra": "mean: 57.2157753571381 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.86521675259895,
            "unit": "iter/sec",
            "range": "stddev: 0.004548249123654028",
            "extra": "mean: 59.29363462499815 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.415200005354357,
            "unit": "iter/sec",
            "range": "stddev: 0.004209226768718046",
            "extra": "mean: 64.87103635714472 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef3507e3e3c7129bf9aa12e4fddeea0a58a298d7",
          "message": "Merge pull request #121 from stac-utils/multiWMTSLayers\n\nSupport multiple Layers in WMTS endpoint",
          "timestamp": "2023-09-18T21:13:37-06:00",
          "tree_id": "181994dce562396166e56c5d03ea73b5c639b137",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/ef3507e3e3c7129bf9aa12e4fddeea0a58a298d7"
        },
        "date": 1695093479357,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.038290002357341,
            "unit": "iter/sec",
            "range": "stddev: 0.003238014956494668",
            "extra": "mean: 329.13250520000474 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.317067822126652,
            "unit": "iter/sec",
            "range": "stddev: 0.004218642023103951",
            "extra": "mean: 158.30129233333898 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.68285178186055,
            "unit": "iter/sec",
            "range": "stddev: 0.0028395397336876244",
            "extra": "mean: 130.1600015714257 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.26481344314705,
            "unit": "iter/sec",
            "range": "stddev: 0.0031659671023007365",
            "extra": "mean: 61.48241438461355 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.69971009562324,
            "unit": "iter/sec",
            "range": "stddev: 0.0026626444592560915",
            "extra": "mean: 44.05342604762213 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.014611343687907,
            "unit": "iter/sec",
            "range": "stddev: 0.003012596873311212",
            "extra": "mean: 47.585938357140584 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.87212044953008,
            "unit": "iter/sec",
            "range": "stddev: 0.0031889231635406144",
            "extra": "mean: 52.98821627777923 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "25de1bbecbcb9f3e71f2f810bbe7f294dbaf9419",
          "message": "Bump version: 0.5.1 → 0.6.0",
          "timestamp": "2023-09-18T21:20:33-06:00",
          "tree_id": "eb6b2a5718eef2cbd9e71aabe7f97940b7dbdc23",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/25de1bbecbcb9f3e71f2f810bbe7f294dbaf9419"
        },
        "date": 1695093918523,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.945081260281657,
            "unit": "iter/sec",
            "range": "stddev: 0.004452491919718538",
            "extra": "mean: 339.54920479999373 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.282939584187416,
            "unit": "iter/sec",
            "range": "stddev: 0.004419992734826145",
            "extra": "mean: 159.16116757142618 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.63826725261975,
            "unit": "iter/sec",
            "range": "stddev: 0.005556571358003374",
            "extra": "mean: 130.91974487499414 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.424447672104762,
            "unit": "iter/sec",
            "range": "stddev: 0.002842125277321381",
            "extra": "mean: 60.884847999996815 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.40012759112883,
            "unit": "iter/sec",
            "range": "stddev: 0.0037924838199335014",
            "extra": "mean: 44.64260285713874 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.861508447450568,
            "unit": "iter/sec",
            "range": "stddev: 0.0025000031959312935",
            "extra": "mean: 47.93517221053147 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.4740507867498,
            "unit": "iter/sec",
            "range": "stddev: 0.002869386186784479",
            "extra": "mean: 51.350384722237806 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41c706e4793b05497ea9585cf5b9fdf0604002b0",
          "message": "Merge pull request #115 from stac-utils/pydantic2.0\n\nupdate requirements for pydantic 2.0",
          "timestamp": "2023-09-22T15:21:40+02:00",
          "tree_id": "cb45c8d4480c56b2fb4d8d92fe28967cbb6ec1df",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/41c706e4793b05497ea9585cf5b9fdf0604002b0"
        },
        "date": 1695389226199,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.15764693933518,
            "unit": "iter/sec",
            "range": "stddev: 0.00992721707231194",
            "extra": "mean: 316.6915172000017 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.458667267960147,
            "unit": "iter/sec",
            "range": "stddev: 0.0033085454138861064",
            "extra": "mean: 154.83070399999596 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.600439130951908,
            "unit": "iter/sec",
            "range": "stddev: 0.00477557576962516",
            "extra": "mean: 131.57134512499624 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.600959258318746,
            "unit": "iter/sec",
            "range": "stddev: 0.0031253667582967774",
            "extra": "mean: 60.237482933337105 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.4641476135316,
            "unit": "iter/sec",
            "range": "stddev: 0.0036815048315675357",
            "extra": "mean: 44.51537699999958 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.639132756444816,
            "unit": "iter/sec",
            "range": "stddev: 0.004005384861075737",
            "extra": "mean: 46.21257290000074 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.508111550816285,
            "unit": "iter/sec",
            "range": "stddev: 0.0032492773625569836",
            "extra": "mean: 51.26072799999735 msec\nrounds: 19"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a2bf3991f07c06a2c814503ead5f6630a8489d89",
          "message": "Merge pull request #124 from stac-utils/titiler014\n\nupdate titiler version",
          "timestamp": "2023-09-22T16:32:33+02:00",
          "tree_id": "f08fb8afbc326ea3371db78129a2a109927a89ec",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/a2bf3991f07c06a2c814503ead5f6630a8489d89"
        },
        "date": 1695393479014,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.6200497356704924,
            "unit": "iter/sec",
            "range": "stddev: 0.009416500863943219",
            "extra": "mean: 381.67214400000375 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.3569059135420165,
            "unit": "iter/sec",
            "range": "stddev: 0.00835073434494843",
            "extra": "mean: 186.67492319998473 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.581136000245921,
            "unit": "iter/sec",
            "range": "stddev: 0.004119807539699674",
            "extra": "mean: 151.94945066666796 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 13.835190847473365,
            "unit": "iter/sec",
            "range": "stddev: 0.0045807686026104084",
            "extra": "mean: 72.2794510769343 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 18.666984488546913,
            "unit": "iter/sec",
            "range": "stddev: 0.003613657172615757",
            "extra": "mean: 53.57051647059266 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.486170930572285,
            "unit": "iter/sec",
            "range": "stddev: 0.005200775539944293",
            "extra": "mean: 57.18804900000324 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.813937280399744,
            "unit": "iter/sec",
            "range": "stddev: 0.005291197253726885",
            "extra": "mean: 63.23535892857178 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "7eba5ef20dc3502ad0617d7a423fa16ae9517feb",
          "message": "update pydantic for breaking changes",
          "timestamp": "2023-09-28T11:27:23+02:00",
          "tree_id": "9a51f933a8bd49ab4156d6594e63c5ae2aab8efb",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/7eba5ef20dc3502ad0617d7a423fa16ae9517feb"
        },
        "date": 1695893581882,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.031725446060777,
            "unit": "iter/sec",
            "range": "stddev: 0.02607030370434554",
            "extra": "mean: 329.8451715999988 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.406869570029232,
            "unit": "iter/sec",
            "range": "stddev: 0.0046013371089499095",
            "extra": "mean: 156.08246571428757 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.530972720939784,
            "unit": "iter/sec",
            "range": "stddev: 0.005123277130767127",
            "extra": "mean: 132.7849717499987 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.219167333164425,
            "unit": "iter/sec",
            "range": "stddev: 0.0030839819678126954",
            "extra": "mean: 61.65544626666701 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.1410312947633,
            "unit": "iter/sec",
            "range": "stddev: 0.0034269347433368226",
            "extra": "mean: 45.16501452380474 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.793610310038687,
            "unit": "iter/sec",
            "range": "stddev: 0.0026344352168050085",
            "extra": "mean: 48.09169668420797 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.104116105037168,
            "unit": "iter/sec",
            "range": "stddev: 0.0024963010572487203",
            "extra": "mean: 52.34474049999783 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "54b597c40e6595f0684e0c53b78e397f9f787a6f",
          "message": "update changelog",
          "timestamp": "2023-09-28T11:35:23+02:00",
          "tree_id": "1258b8a8737c80a49931684e95dc5ef00babc4ff",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/54b597c40e6595f0684e0c53b78e397f9f787a6f"
        },
        "date": 1695894037637,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.8543808962068526,
            "unit": "iter/sec",
            "range": "stddev: 0.03947655610911104",
            "extra": "mean: 350.3386675999991 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.21230320611533,
            "unit": "iter/sec",
            "range": "stddev: 0.011789696373214012",
            "extra": "mean: 160.97089385714622 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.374179634892899,
            "unit": "iter/sec",
            "range": "stddev: 0.010017769710485862",
            "extra": "mean: 135.6083048571577 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.130445623318533,
            "unit": "iter/sec",
            "range": "stddev: 0.003192784548133087",
            "extra": "mean: 61.99456750000617 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 21.92289002917232,
            "unit": "iter/sec",
            "range": "stddev: 0.004435368775382933",
            "extra": "mean: 45.614423950004834 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.4578629074691,
            "unit": "iter/sec",
            "range": "stddev: 0.003685943336328094",
            "extra": "mean: 48.880961052627995 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.26205363754244,
            "unit": "iter/sec",
            "range": "stddev: 0.005084474374880506",
            "extra": "mean: 54.75835411764633 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "606cb3591a5593c2607185135bc5e3e6df3720c2",
          "message": "Merge pull request #125 from stac-utils/FeaturePartEndpoints\n\nadd feature and bbox endpoints",
          "timestamp": "2023-10-03T12:37:03+02:00",
          "tree_id": "0c4f2531060019362cf0b4c91f8d86004cb8bda8",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/606cb3591a5593c2607185135bc5e3e6df3720c2"
        },
        "date": 1696329741357,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.0462650938430316,
            "unit": "iter/sec",
            "range": "stddev: 0.008192879959366534",
            "extra": "mean: 328.27083959999186 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.357742402166192,
            "unit": "iter/sec",
            "range": "stddev: 0.006362484984385347",
            "extra": "mean: 157.2885368333393 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.740915846154953,
            "unit": "iter/sec",
            "range": "stddev: 0.0016758707012305006",
            "extra": "mean: 129.1836805714297 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.053828040852938,
            "unit": "iter/sec",
            "range": "stddev: 0.0046010555158925515",
            "extra": "mean: 62.29043923077116 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 21.995854524881672,
            "unit": "iter/sec",
            "range": "stddev: 0.003563038060857666",
            "extra": "mean: 45.46311210000056 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.423116803801662,
            "unit": "iter/sec",
            "range": "stddev: 0.005003296642701113",
            "extra": "mean: 48.964122842104835 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.13948702582866,
            "unit": "iter/sec",
            "range": "stddev: 0.004850153287224805",
            "extra": "mean: 52.24800427777944 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "2ff16eed4bfee95ae90ed740a83a4dae80311c6d",
          "message": "Bump version: 0.7.0 → 0.8.0",
          "timestamp": "2023-10-06T13:40:14+02:00",
          "tree_id": "555d0a097a3a8474dcc933eb89cbe8ca253b416d",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/2ff16eed4bfee95ae90ed740a83a4dae80311c6d"
        },
        "date": 1696592741269,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.0816598688095125,
            "unit": "iter/sec",
            "range": "stddev: 0.01071096989453002",
            "extra": "mean: 324.5004454000025 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.302701490384409,
            "unit": "iter/sec",
            "range": "stddev: 0.00711531559108007",
            "extra": "mean: 158.66212314285073 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.694440162007406,
            "unit": "iter/sec",
            "range": "stddev: 0.004847982357362645",
            "extra": "mean: 129.96397125000314 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.02542364481147,
            "unit": "iter/sec",
            "range": "stddev: 0.002687803411617809",
            "extra": "mean: 58.73568968750753 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.599890304437903,
            "unit": "iter/sec",
            "range": "stddev: 0.003358171759371079",
            "extra": "mean: 44.248002380951014 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.535696636631663,
            "unit": "iter/sec",
            "range": "stddev: 0.0033294599492440066",
            "extra": "mean: 46.434532250005134 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.799747397323173,
            "unit": "iter/sec",
            "range": "stddev: 0.0024947333490095477",
            "extra": "mean: 50.50569484210667 msec\nrounds: 19"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c339baf3147b2cab42d3284b2a84ca95381ab4e4",
          "message": "Merge pull request #128 from stac-utils/PgSTACDepsAndPoolCheck\n\nadd database pool check and more params in dependency",
          "timestamp": "2023-10-10T12:42:23+02:00",
          "tree_id": "e106dbcae930117ee14498a6d8e3af9ed1cc09ab",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/c339baf3147b2cab42d3284b2a84ca95381ab4e4"
        },
        "date": 1696934906431,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.6242427607115917,
            "unit": "iter/sec",
            "range": "stddev: 0.007818249495675259",
            "extra": "mean: 381.06230680001545 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.299777263610542,
            "unit": "iter/sec",
            "range": "stddev: 0.005259479117779824",
            "extra": "mean: 188.68717500001821 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.140237950676635,
            "unit": "iter/sec",
            "range": "stddev: 0.005985429441653372",
            "extra": "mean: 162.86013799999446 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 12.92289489714579,
            "unit": "iter/sec",
            "range": "stddev: 0.005461343150587882",
            "extra": "mean: 77.38204233332151 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 17.81823951526004,
            "unit": "iter/sec",
            "range": "stddev: 0.0028530441779422125",
            "extra": "mean: 56.12226725000369 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.12604455385229,
            "unit": "iter/sec",
            "range": "stddev: 0.0040708121064947575",
            "extra": "mean: 58.390598999992825 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.071114507084953,
            "unit": "iter/sec",
            "range": "stddev: 0.005686965951253884",
            "extra": "mean: 66.35209357144082 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a6bd27f238a51129c77e2a37987912fb4c511ef",
          "message": "Merge pull request #129 from stac-utils/search_id\n\nreplace `searchid` by `search_id` in path parameters and `searchid` by `id` in response model",
          "timestamp": "2023-10-12T16:51:11+02:00",
          "tree_id": "b926834c3db3990f481b12f2c5549c5e4c18c164",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/9a6bd27f238a51129c77e2a37987912fb4c511ef"
        },
        "date": 1697122572614,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.9753880069608027,
            "unit": "iter/sec",
            "range": "stddev: 0.029654059131826525",
            "extra": "mean: 336.0906199999931 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.403382973820592,
            "unit": "iter/sec",
            "range": "stddev: 0.005611470560787215",
            "extra": "mean: 156.1674514999917 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.565791415217377,
            "unit": "iter/sec",
            "range": "stddev: 0.008427502799748897",
            "extra": "mean: 132.17387912501266 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.058480010658545,
            "unit": "iter/sec",
            "range": "stddev: 0.005589313483648777",
            "extra": "mean: 62.27239435714133 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.41819271610086,
            "unit": "iter/sec",
            "range": "stddev: 0.004257630257703472",
            "extra": "mean: 44.606628761907054 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.847431560937732,
            "unit": "iter/sec",
            "range": "stddev: 0.004078416342660557",
            "extra": "mean: 47.96753965000278 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.733678200220577,
            "unit": "iter/sec",
            "range": "stddev: 0.0044593596914140506",
            "extra": "mean: 53.379800235290986 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "d777eca04770622982121daa2df42d429e8c244d",
          "message": "searchInfoExtension",
          "timestamp": "2023-10-13T14:23:05+02:00",
          "tree_id": "1a444c975e6a1d0b4d06cc825a685da02598cbec",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/d777eca04770622982121daa2df42d429e8c244d"
        },
        "date": 1697200130674,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.2723215010532107,
            "unit": "iter/sec",
            "range": "stddev: 0.007861939307219018",
            "extra": "mean: 305.593444800013 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.6446120790848715,
            "unit": "iter/sec",
            "range": "stddev: 0.005197516986349158",
            "extra": "mean: 150.4978752857044 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.662024835795435,
            "unit": "iter/sec",
            "range": "stddev: 0.008724028206309587",
            "extra": "mean: 130.51380299998527 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.22568643157563,
            "unit": "iter/sec",
            "range": "stddev: 0.002862940553459624",
            "extra": "mean: 58.05283893749191 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 23.849138391099096,
            "unit": "iter/sec",
            "range": "stddev: 0.0032162170662202354",
            "extra": "mean: 41.930235952390504 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.664186407983102,
            "unit": "iter/sec",
            "range": "stddev: 0.0032382046641884635",
            "extra": "mean: 46.15913015000217 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 20.32791181363287,
            "unit": "iter/sec",
            "range": "stddev: 0.002474674241939581",
            "extra": "mean: 49.19344442105224 msec\nrounds: 19"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "715fd697c91de71e2220678f729ca3052e71e64b",
          "message": "Merge pull request #130 from stac-utils/SearchInfoExtension\n\nadd searchInfoExtension",
          "timestamp": "2023-10-13T15:10:23+02:00",
          "tree_id": "272c15f3ae633d4ec2833fc8f16389847c7944bb",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/715fd697c91de71e2220678f729ca3052e71e64b"
        },
        "date": 1697202954593,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.5271376729553303,
            "unit": "iter/sec",
            "range": "stddev: 0.017116648776261626",
            "extra": "mean: 395.7045991999962 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.231181893438,
            "unit": "iter/sec",
            "range": "stddev: 0.0031931009284519624",
            "extra": "mean: 191.16138960000626 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.110155919488124,
            "unit": "iter/sec",
            "range": "stddev: 0.009331234766880527",
            "extra": "mean: 163.6619446666714 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 13.080680459815111,
            "unit": "iter/sec",
            "range": "stddev: 0.005424354965418072",
            "extra": "mean: 76.44862230769107 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 18.031357770819334,
            "unit": "iter/sec",
            "range": "stddev: 0.003908380490088699",
            "extra": "mean: 55.4589406249999 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.0860755769893,
            "unit": "iter/sec",
            "range": "stddev: 0.006107296173236817",
            "extra": "mean: 62.165566437501596 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 14.505132031196093,
            "unit": "iter/sec",
            "range": "stddev: 0.0067389203025451155",
            "extra": "mean: 68.94111669230632 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3650371c1c81d1f64ffdb3acbd44eaa29a2f6f72",
          "message": "Merge pull request #131 from stac-utils/refactorFactory\n\nrefactor factories to allow more custom prefixes",
          "timestamp": "2023-10-17T14:46:26+02:00",
          "tree_id": "d8788873c7b83e585b354e8d521661b21d6df9f4",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/3650371c1c81d1f64ffdb3acbd44eaa29a2f6f72"
        },
        "date": 1697547141511,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.278620562303842,
            "unit": "iter/sec",
            "range": "stddev: 0.013592144740952074",
            "extra": "mean: 438.86201000000256 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 4.794542881976636,
            "unit": "iter/sec",
            "range": "stddev: 0.006683809401733469",
            "extra": "mean: 208.57045700000754 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 5.450881560263683,
            "unit": "iter/sec",
            "range": "stddev: 0.011518470539314252",
            "extra": "mean: 183.45656366667149 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 11.35109296031433,
            "unit": "iter/sec",
            "range": "stddev: 0.0066077580730807195",
            "extra": "mean: 88.09724345454644 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 15.278091871209678,
            "unit": "iter/sec",
            "range": "stddev: 0.007480775089533665",
            "extra": "mean: 65.45319981249875 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 15.182324842681734,
            "unit": "iter/sec",
            "range": "stddev: 0.004016488297138821",
            "extra": "mean: 65.86606533333565 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 14.01078784751989,
            "unit": "iter/sec",
            "range": "stddev: 0.00515860578157767",
            "extra": "mean: 71.37357376923056 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "66cb0d5b52a7ac0b5fbf2b7c1d4b3f742c98ed99",
          "message": "Merge pull request #132 from stac-utils/CollectionsMosaics\n\nadd /collections/{collection_id} endpoints",
          "timestamp": "2023-10-17T17:14:50+02:00",
          "tree_id": "0e7de542cb81c1b1671727300ceb050b37d24c35",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/66cb0d5b52a7ac0b5fbf2b7c1d4b3f742c98ed99"
        },
        "date": 1697555989082,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.0804917346568232,
            "unit": "iter/sec",
            "range": "stddev: 0.007985116383091496",
            "extra": "mean: 324.6234972000025 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.450482293207562,
            "unit": "iter/sec",
            "range": "stddev: 0.00419396923973442",
            "extra": "mean: 155.0271676666739 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.809855219986425,
            "unit": "iter/sec",
            "range": "stddev: 0.0037063355689232968",
            "extra": "mean: 128.0433467499975 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.551913884504916,
            "unit": "iter/sec",
            "range": "stddev: 0.002950624449941064",
            "extra": "mean: 60.415974066669754 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.594702394649662,
            "unit": "iter/sec",
            "range": "stddev: 0.003187085467861386",
            "extra": "mean: 44.258162047613254 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.56930023552218,
            "unit": "iter/sec",
            "range": "stddev: 0.0033505788172156466",
            "extra": "mean: 46.36219019999146 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.62314289067521,
            "unit": "iter/sec",
            "range": "stddev: 0.002541398467986311",
            "extra": "mean: 50.96023636841545 msec\nrounds: 19"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "0a953b00c2f79162ed29d90b159d24bad54c4b99",
          "message": "update changelog",
          "timestamp": "2023-10-17T18:37:10+02:00",
          "tree_id": "671982c8894e845a2f18cf48a4b7e0186aa3c5cb",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/0a953b00c2f79162ed29d90b159d24bad54c4b99"
        },
        "date": 1697560968822,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.561999013134244,
            "unit": "iter/sec",
            "range": "stddev: 0.004826094126186881",
            "extra": "mean: 390.3202128000203 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.35772300287066,
            "unit": "iter/sec",
            "range": "stddev: 0.009890558830028028",
            "extra": "mean: 186.64645399999245 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.6676705003355,
            "unit": "iter/sec",
            "range": "stddev: 0.005170591180102109",
            "extra": "mean: 149.97741714286607 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 13.756543503616,
            "unit": "iter/sec",
            "range": "stddev: 0.0068010833160209875",
            "extra": "mean: 72.69267892309891 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 19.12568810281359,
            "unit": "iter/sec",
            "range": "stddev: 0.00419137107708159",
            "extra": "mean: 52.28570049999348 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 18.199604294991655,
            "unit": "iter/sec",
            "range": "stddev: 0.005472619341552828",
            "extra": "mean: 54.9462495882501 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 16.21248800124085,
            "unit": "iter/sec",
            "range": "stddev: 0.0038518185239742085",
            "extra": "mean: 61.68084749999281 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "719f16b8785970ddd934a0c9e9577b6470596af2",
          "message": "Merge pull request #135 from stac-utils/feat/required-path-dependency\n\nmake `path_dependency` a required input to `MosaicTilerFactory` class",
          "timestamp": "2023-10-18T18:17:48+02:00",
          "tree_id": "c10c6795cc93b14013a3f0102f42c35a2e0dca51",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/719f16b8785970ddd934a0c9e9577b6470596af2"
        },
        "date": 1697646181474,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.012248647030877,
            "unit": "iter/sec",
            "range": "stddev: 0.0044750873463885055",
            "extra": "mean: 331.97790660000237 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.265700965505456,
            "unit": "iter/sec",
            "range": "stddev: 0.006232740628037028",
            "extra": "mean: 159.59906249999753 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.734649663451696,
            "unit": "iter/sec",
            "range": "stddev: 0.0031915533808914254",
            "extra": "mean: 129.28833800000916 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.978089224940529,
            "unit": "iter/sec",
            "range": "stddev: 0.003128456160816235",
            "extra": "mean: 62.58570633333799 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 21.58781027972297,
            "unit": "iter/sec",
            "range": "stddev: 0.00460577146521851",
            "extra": "mean: 46.3224378499973 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.56810658405284,
            "unit": "iter/sec",
            "range": "stddev: 0.003275168493760069",
            "extra": "mean: 48.61896236843378 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.60657675185482,
            "unit": "iter/sec",
            "range": "stddev: 0.004157908888417065",
            "extra": "mean: 53.74443742857287 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "b4dc2a44a392b8ac556c51203e846dad863650c7",
          "message": "update docs",
          "timestamp": "2023-10-18T18:20:50+02:00",
          "tree_id": "1ef1865b106579c3baf2f72676bba6890fc21340",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/b4dc2a44a392b8ac556c51203e846dad863650c7"
        },
        "date": 1697646379927,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.4328043053753836,
            "unit": "iter/sec",
            "range": "stddev: 0.018594305332043235",
            "extra": "mean: 411.04826960000764 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.181418133002949,
            "unit": "iter/sec",
            "range": "stddev: 0.01154257622329996",
            "extra": "mean: 192.99735599999508 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.319006160444081,
            "unit": "iter/sec",
            "range": "stddev: 0.010035278125754419",
            "extra": "mean: 158.25273383334113 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 13.373898194324134,
            "unit": "iter/sec",
            "range": "stddev: 0.004607365247452833",
            "extra": "mean: 74.77251474999254 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 16.69539263080154,
            "unit": "iter/sec",
            "range": "stddev: 0.006026136098012846",
            "extra": "mean: 59.89676446153698 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.081908927479294,
            "unit": "iter/sec",
            "range": "stddev: 0.0057387134630660485",
            "extra": "mean: 62.18167286666396 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.147500047611144,
            "unit": "iter/sec",
            "range": "stddev: 0.004708490291997831",
            "extra": "mean: 66.01749442857445 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "bd13261720cad13882d0de3ea35837b96367322f",
          "message": "fix docs",
          "timestamp": "2023-10-18T18:54:15+02:00",
          "tree_id": "52e6a165cde94c7d2bb707cdd0fa6de0fafa4afa",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/bd13261720cad13882d0de3ea35837b96367322f"
        },
        "date": 1697648405468,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.55076057285529,
            "unit": "iter/sec",
            "range": "stddev: 0.004679690831581262",
            "extra": "mean: 392.0399313999951 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.660928829087087,
            "unit": "iter/sec",
            "range": "stddev: 0.00941553755680749",
            "extra": "mean: 176.6494563333462 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.760322063171795,
            "unit": "iter/sec",
            "range": "stddev: 0.008519861003098126",
            "extra": "mean: 147.92194671429928 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 14.418363038413602,
            "unit": "iter/sec",
            "range": "stddev: 0.004245651369302783",
            "extra": "mean: 69.35600090910364 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 19.547849827904102,
            "unit": "iter/sec",
            "range": "stddev: 0.005619487771314775",
            "extra": "mean: 51.15652150000268 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.82832019391831,
            "unit": "iter/sec",
            "range": "stddev: 0.004235921487784439",
            "extra": "mean: 56.09053400000777 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.404313124698001,
            "unit": "iter/sec",
            "range": "stddev: 0.006322061233258118",
            "extra": "mean: 64.91688346666251 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "ed26e44c951e97d6478609ea72b0de4f94c400d2",
          "message": "0.8.0 -> 1.0.0a0",
          "timestamp": "2023-10-20T00:41:19+02:00",
          "tree_id": "2902a0bc718f839c0ecd34d1f7d8309812c24dec",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/ed26e44c951e97d6478609ea72b0de4f94c400d2"
        },
        "date": 1697755653490,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.275313822590627,
            "unit": "iter/sec",
            "range": "stddev: 0.031018673699682676",
            "extra": "mean: 439.49981320001825 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.070000359280044,
            "unit": "iter/sec",
            "range": "stddev: 0.009576282425448666",
            "extra": "mean: 197.23864480001794 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 5.961090300464609,
            "unit": "iter/sec",
            "range": "stddev: 0.004196439838002592",
            "extra": "mean: 167.7545465000018 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 12.647999335915099,
            "unit": "iter/sec",
            "range": "stddev: 0.006120028801638101",
            "extra": "mean: 79.06388776922313 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 18.617179875411026,
            "unit": "iter/sec",
            "range": "stddev: 0.0033492882370994644",
            "extra": "mean: 53.71382812499803 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.163054858743457,
            "unit": "iter/sec",
            "range": "stddev: 0.005414625199886117",
            "extra": "mean: 58.26468587499534 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 14.92206223415983,
            "unit": "iter/sec",
            "range": "stddev: 0.005543148509597111",
            "extra": "mean: 67.01486592857009 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "14e7c22c8ff9e40e4155b09edfbbb3e2e120d5f6",
          "message": "add API documentation",
          "timestamp": "2023-10-20T09:50:34+02:00",
          "tree_id": "82f61a0b02890012ef0e02e99452e922128e05ae",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/14e7c22c8ff9e40e4155b09edfbbb3e2e120d5f6"
        },
        "date": 1697788596069,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.3178437171843003,
            "unit": "iter/sec",
            "range": "stddev: 0.01045514372830979",
            "extra": "mean: 431.4354728000353 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 4.916722612496413,
            "unit": "iter/sec",
            "range": "stddev: 0.002847258850427448",
            "extra": "mean: 203.38751619999584 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 5.816189142432548,
            "unit": "iter/sec",
            "range": "stddev: 0.00594378712821577",
            "extra": "mean: 171.93388583332117 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 12.131534647978654,
            "unit": "iter/sec",
            "range": "stddev: 0.005434837082621646",
            "extra": "mean: 82.42980208333488 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 16.811827855446,
            "unit": "iter/sec",
            "range": "stddev: 0.005203989890387697",
            "extra": "mean: 59.48193192306935 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.068089928997587,
            "unit": "iter/sec",
            "range": "stddev: 0.004597870875271898",
            "extra": "mean: 62.235150812501416 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 14.474409915811279,
            "unit": "iter/sec",
            "range": "stddev: 0.00402919891678058",
            "extra": "mean: 69.08744507143183 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "d08c2be14c6d29c7c227ef7bb44cc489d338cab2",
          "message": "add API documentation",
          "timestamp": "2023-10-20T09:51:23+02:00",
          "tree_id": "71c1a72c63fd9095ce8ef053fd4ac9b65c1e297c",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/d08c2be14c6d29c7c227ef7bb44cc489d338cab2"
        },
        "date": 1697788614475,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.1728814240964773,
            "unit": "iter/sec",
            "range": "stddev: 0.006620786318729979",
            "extra": "mean: 315.17093339999747 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.517209299584092,
            "unit": "iter/sec",
            "range": "stddev: 0.009710768480580145",
            "extra": "mean: 153.4399087142739 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.737051799371939,
            "unit": "iter/sec",
            "range": "stddev: 0.003262015147741317",
            "extra": "mean: 129.24819762498885 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.872042788555042,
            "unit": "iter/sec",
            "range": "stddev: 0.0027529624572952493",
            "extra": "mean: 59.26964579999397 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 23.53159246440274,
            "unit": "iter/sec",
            "range": "stddev: 0.003060171471657778",
            "extra": "mean: 42.49606147619391 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.53162084314477,
            "unit": "iter/sec",
            "range": "stddev: 0.0034324918934458995",
            "extra": "mean: 46.4433219999961 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.930171168601355,
            "unit": "iter/sec",
            "range": "stddev: 0.0025064241238868835",
            "extra": "mean: 50.17518372222677 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "7da390e42d3abaace5ca9a7172c799289e4cacf7",
          "message": "add missing requirements for docs",
          "timestamp": "2023-10-20T09:55:36+02:00",
          "tree_id": "46e680a013b0399a9ca859674c009da0ba84483e",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/7da390e42d3abaace5ca9a7172c799289e4cacf7"
        },
        "date": 1697788822203,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.2642519944880277,
            "unit": "iter/sec",
            "range": "stddev: 0.005558203255794542",
            "extra": "mean: 306.3488975999974 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.681597848840124,
            "unit": "iter/sec",
            "range": "stddev: 0.00531424037106804",
            "extra": "mean: 149.6647991428566 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.817097140167826,
            "unit": "iter/sec",
            "range": "stddev: 0.005941497143954886",
            "extra": "mean: 127.92472475000238 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.08762719773413,
            "unit": "iter/sec",
            "range": "stddev: 0.002951705445805697",
            "extra": "mean: 58.521875999998585 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 23.55179942513349,
            "unit": "iter/sec",
            "range": "stddev: 0.003321362592470791",
            "extra": "mean: 42.45960072727361 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.73804924812203,
            "unit": "iter/sec",
            "range": "stddev: 0.003091866473980786",
            "extra": "mean: 46.00228790476178 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 20.632595374171473,
            "unit": "iter/sec",
            "range": "stddev: 0.002465435793716597",
            "extra": "mean: 48.46700000000151 msec\nrounds: 19"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89968616c11486e4fe781bc721d644ef475db342",
          "message": "Merge pull request #137 from stac-utils/ItemIdParams\n\nrename `dependencies.ItemPathParams` to `ItemIdParams`",
          "timestamp": "2023-10-20T10:47:29+02:00",
          "tree_id": "d7c9a2ce8bb1bad941be6167269c168a3b2b80f9",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/89968616c11486e4fe781bc721d644ef475db342"
        },
        "date": 1697791948994,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.1292546637224676,
            "unit": "iter/sec",
            "range": "stddev: 0.0037534285084698726",
            "extra": "mean: 319.56491480000864 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.3539461682824045,
            "unit": "iter/sec",
            "range": "stddev: 0.007262315398799213",
            "extra": "mean: 157.38251057142958 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.7128344604279,
            "unit": "iter/sec",
            "range": "stddev: 0.004404645505286308",
            "extra": "mean: 129.65402085714166 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.401495811170353,
            "unit": "iter/sec",
            "range": "stddev: 0.003489241366838052",
            "extra": "mean: 60.970048799996825 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 21.86456329917388,
            "unit": "iter/sec",
            "range": "stddev: 0.004395099386952481",
            "extra": "mean: 45.73610670000363 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 20.769246469984296,
            "unit": "iter/sec",
            "range": "stddev: 0.003209803752640471",
            "extra": "mean: 48.14811174999534 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.948333649168667,
            "unit": "iter/sec",
            "range": "stddev: 0.003172482567348697",
            "extra": "mean: 52.77508927777793 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "e722f22a86f648bd54e3c72416eba22c2a40de9c",
          "message": "update migration guide",
          "timestamp": "2023-10-20T10:53:27+02:00",
          "tree_id": "bd196a6c74f7b1ef933061245c22b4d67393d687",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/e722f22a86f648bd54e3c72416eba22c2a40de9c"
        },
        "date": 1697792319815,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.5366392721851807,
            "unit": "iter/sec",
            "range": "stddev: 0.008155487162338932",
            "extra": "mean: 394.222391400001 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.676685399214859,
            "unit": "iter/sec",
            "range": "stddev: 0.008408904030293398",
            "extra": "mean: 176.15913683331996 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.974078587788827,
            "unit": "iter/sec",
            "range": "stddev: 0.009330520604605427",
            "extra": "mean: 143.3881174999859 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 14.07994222735474,
            "unit": "iter/sec",
            "range": "stddev: 0.0024866211868194983",
            "extra": "mean: 71.0230186923057 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 19.208937226974882,
            "unit": "iter/sec",
            "range": "stddev: 0.003151791395503009",
            "extra": "mean: 52.059100833320024 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.61841900172261,
            "unit": "iter/sec",
            "range": "stddev: 0.0038886897089550256",
            "extra": "mean: 56.75878181250127 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.237156927910696,
            "unit": "iter/sec",
            "range": "stddev: 0.0026842544061923003",
            "extra": "mean: 54.83310824998 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "b600454d19b093bb966da09359e2cb3d6702b65d",
          "message": "release 1.0.0a1",
          "timestamp": "2023-10-20T10:59:06+02:00",
          "tree_id": "20f7d80bcea838218c809d447649e24ea2d09df9",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/b600454d19b093bb966da09359e2cb3d6702b65d"
        },
        "date": 1697792677542,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.5918519989144815,
            "unit": "iter/sec",
            "range": "stddev: 0.01306112472235142",
            "extra": "mean: 385.8244993999733 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.355767032321091,
            "unit": "iter/sec",
            "range": "stddev: 0.008717743793159732",
            "extra": "mean: 186.7146188333398 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.41382680810771,
            "unit": "iter/sec",
            "range": "stddev: 0.00393739037516865",
            "extra": "mean: 155.91315916667745 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 13.580170793693657,
            "unit": "iter/sec",
            "range": "stddev: 0.006003948187873971",
            "extra": "mean: 73.63677638460769 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 19.281931756049417,
            "unit": "iter/sec",
            "range": "stddev: 0.0035728310951774764",
            "extra": "mean: 51.86202361110759 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.72084827632397,
            "unit": "iter/sec",
            "range": "stddev: 0.0062857537643453264",
            "extra": "mean: 56.43070717647614 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 16.70510581118353,
            "unit": "iter/sec",
            "range": "stddev: 0.004737518958473324",
            "extra": "mean: 59.86193750000268 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "a930989f1b70cb2f8c71dc13b640f96797e72eaf",
          "message": "fix tests",
          "timestamp": "2023-10-26T09:19:49+02:00",
          "tree_id": "c19fe8c9f480d3a4e9143e5f5dfe8249308f7b22",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/a930989f1b70cb2f8c71dc13b640f96797e72eaf"
        },
        "date": 1698305208730,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.638475314992529,
            "unit": "iter/sec",
            "range": "stddev: 0.008539802250124334",
            "extra": "mean: 379.00676739999426 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.218189068352598,
            "unit": "iter/sec",
            "range": "stddev: 0.011762478253970062",
            "extra": "mean: 191.6373644000032 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.251834092752919,
            "unit": "iter/sec",
            "range": "stddev: 0.011646686829126602",
            "extra": "mean: 159.95306100000204 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 13.045953205816026,
            "unit": "iter/sec",
            "range": "stddev: 0.008093204488759227",
            "extra": "mean: 76.6521222500008 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 18.24978970792853,
            "unit": "iter/sec",
            "range": "stddev: 0.005643937056266276",
            "extra": "mean: 54.795151944438835 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.557847595383045,
            "unit": "iter/sec",
            "range": "stddev: 0.005179258651796023",
            "extra": "mean: 60.39432325001215 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 16.154306974093256,
            "unit": "iter/sec",
            "range": "stddev: 0.00463164191324969",
            "extra": "mean: 61.90299599999586 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "fea688e66170146b7ea8b3a6c3c76352677e7646",
          "message": "fetch",
          "timestamp": "2023-10-26T09:23:53+02:00",
          "tree_id": "bbcac98fe3de74bba078340a568152f9ca0231ec",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/fea688e66170146b7ea8b3a6c3c76352677e7646"
        },
        "date": 1698305395125,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.103882645186873,
            "unit": "iter/sec",
            "range": "stddev: 0.007771199825156561",
            "extra": "mean: 322.1771291999971 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.427443458810929,
            "unit": "iter/sec",
            "range": "stddev: 0.009054492340125526",
            "extra": "mean: 155.58285442856297 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.808565329509389,
            "unit": "iter/sec",
            "range": "stddev: 0.006204269681076905",
            "extra": "mean: 128.06449812501342 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.58382130287634,
            "unit": "iter/sec",
            "range": "stddev: 0.0033537855678115354",
            "extra": "mean: 60.29973320000484 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 22.51450490545945,
            "unit": "iter/sec",
            "range": "stddev: 0.0039050087657066953",
            "extra": "mean: 44.415811238092736 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.57044716985367,
            "unit": "iter/sec",
            "range": "stddev: 0.004403934506586983",
            "extra": "mean: 46.35972505000154 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.965412341150813,
            "unit": "iter/sec",
            "range": "stddev: 0.003671157854089316",
            "extra": "mean: 50.08661894444799 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "694e18552f0090d68fcb3d05d914ca32b70db6d4",
          "message": "update endpoints documentation",
          "timestamp": "2023-10-26T09:54:29+02:00",
          "tree_id": "2263245c279f30aa1f14e6cc34a2274c7910a25e",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/694e18552f0090d68fcb3d05d914ca32b70db6d4"
        },
        "date": 1698307249677,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.3807941443038305,
            "unit": "iter/sec",
            "range": "stddev: 0.017561085529793054",
            "extra": "mean: 420.02791480000496 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.005336284113745,
            "unit": "iter/sec",
            "range": "stddev: 0.0086034816441855",
            "extra": "mean: 199.78677620000553 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 5.750436314115982,
            "unit": "iter/sec",
            "range": "stddev: 0.0018364972249307393",
            "extra": "mean: 173.8998478333258 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 12.075857202006642,
            "unit": "iter/sec",
            "range": "stddev: 0.004537456199124991",
            "extra": "mean: 82.80985633333178 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 16.32577508510354,
            "unit": "iter/sec",
            "range": "stddev: 0.006707566889904753",
            "extra": "mean: 61.25283453846245 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 15.995684509347914,
            "unit": "iter/sec",
            "range": "stddev: 0.005806354531109036",
            "extra": "mean: 62.51686193332944 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 14.65432816784337,
            "unit": "iter/sec",
            "range": "stddev: 0.00472913341502751",
            "extra": "mean: 68.2392251999886 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8afd86b6ff5413408282a825ea6881db7a42865f",
          "message": "Merge pull request #138 from stac-utils/UpdateTitiler0.15.2\n\nupdate titiler dependency",
          "timestamp": "2023-11-02T13:52:20+01:00",
          "tree_id": "a3fa88cbb2f728ae96fae435fd9b56a4d6aaa577",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/8afd86b6ff5413408282a825ea6881db7a42865f"
        },
        "date": 1698929900699,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.6740378766929735,
            "unit": "iter/sec",
            "range": "stddev: 0.006899463786214864",
            "extra": "mean: 373.966280999997 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.465883581332426,
            "unit": "iter/sec",
            "range": "stddev: 0.006603600733097727",
            "extra": "mean: 182.95303679999506 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.732433922159408,
            "unit": "iter/sec",
            "range": "stddev: 0.0029619714426611056",
            "extra": "mean: 148.53469214284587 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 14.373125760985706,
            "unit": "iter/sec",
            "range": "stddev: 0.00714563872567039",
            "extra": "mean: 69.5742886153819 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.142383954088288,
            "unit": "iter/sec",
            "range": "stddev: 0.0042187082110757826",
            "extra": "mean: 49.64655635000099 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 18.567683904911487,
            "unit": "iter/sec",
            "range": "stddev: 0.005568684245569398",
            "extra": "mean: 53.85701335294069 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.718508164235388,
            "unit": "iter/sec",
            "range": "stddev: 0.0037433942414929686",
            "extra": "mean: 56.43816007142683 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "dadfd91edcb6811787a088ff3a75ca24d6869d10",
          "message": "version update",
          "timestamp": "2023-11-02T13:53:31+01:00",
          "tree_id": "84db66be970fa5f025823960489f67cdd0c754e6",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/dadfd91edcb6811787a088ff3a75ca24d6869d10"
        },
        "date": 1698930013871,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 2.5015169549028413,
            "unit": "iter/sec",
            "range": "stddev: 0.008863373066375987",
            "extra": "mean: 399.75743439997586 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 5.17687922452723,
            "unit": "iter/sec",
            "range": "stddev: 0.010160423444970788",
            "extra": "mean: 193.16656939998893 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 6.237948887051647,
            "unit": "iter/sec",
            "range": "stddev: 0.0030383656891843826",
            "extra": "mean: 160.3091044999966 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 13.423038605463663,
            "unit": "iter/sec",
            "range": "stddev: 0.004999019666810706",
            "extra": "mean: 74.49878000000415 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 17.740672620652187,
            "unit": "iter/sec",
            "range": "stddev: 0.0056780283371894395",
            "extra": "mean: 56.36764858824376 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.810388943084043,
            "unit": "iter/sec",
            "range": "stddev: 0.0051613171014526",
            "extra": "mean: 59.48702337499512 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.04207899758891,
            "unit": "iter/sec",
            "range": "stddev: 0.006122023471623946",
            "extra": "mean: 66.48017206665978 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "32819c8294f99cdfa1655b5b30f9e87651975084",
          "message": "Merge pull request #139 from stac-utils/feat/remove-reverse\n\nremove reverse option",
          "timestamp": "2023-11-03T08:46:30+01:00",
          "tree_id": "3d08ed5e1c6f3af9897e6e7f4c0ccc5588adc506",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/32819c8294f99cdfa1655b5b30f9e87651975084"
        },
        "date": 1698997877544,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.353793047403886,
            "unit": "iter/sec",
            "range": "stddev: 0.002849179252438691",
            "extra": "mean: 229.6847803999981 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.807826711443738,
            "unit": "iter/sec",
            "range": "stddev: 0.004404224111827514",
            "extra": "mean: 113.53538537500185 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 9.859243351097607,
            "unit": "iter/sec",
            "range": "stddev: 0.0037641690896180876",
            "extra": "mean: 101.42766177778464 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 22.30585451853073,
            "unit": "iter/sec",
            "range": "stddev: 0.0034349511654848787",
            "extra": "mean: 44.83127957143465 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 31.01473895407288,
            "unit": "iter/sec",
            "range": "stddev: 0.003019440149818666",
            "extra": "mean: 32.24273470367801 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 28.553554077961213,
            "unit": "iter/sec",
            "range": "stddev: 0.0028231945989486717",
            "extra": "mean: 35.02190996152876 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 25.75150349778378,
            "unit": "iter/sec",
            "range": "stddev: 0.003189181777540428",
            "extra": "mean: 38.83268408332204 msec\nrounds: 24"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "6008d1bcff5a7c69e609a9bd6d749f61b23d7dfc",
          "message": "version update",
          "timestamp": "2023-11-03T09:10:43+01:00",
          "tree_id": "cf3c01de356157d251fe6990d80ccbb361ec7eb3",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/6008d1bcff5a7c69e609a9bd6d749f61b23d7dfc"
        },
        "date": 1698999368602,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.1434173194026047,
            "unit": "iter/sec",
            "range": "stddev: 0.009404552700213646",
            "extra": "mean: 318.1251161999853 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 6.5239078192188895,
            "unit": "iter/sec",
            "range": "stddev: 0.006179899103655339",
            "extra": "mean: 153.2823619999785 msec\nrounds: 7"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 7.829973265877381,
            "unit": "iter/sec",
            "range": "stddev: 0.006134704165426064",
            "extra": "mean: 127.71435687500343 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.844352443983887,
            "unit": "iter/sec",
            "range": "stddev: 0.0032825767132740077",
            "extra": "mean: 59.36707886667136 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 23.081416978086292,
            "unit": "iter/sec",
            "range": "stddev: 0.004078982380898048",
            "extra": "mean: 43.32489642856022 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 21.508552825842923,
            "unit": "iter/sec",
            "range": "stddev: 0.0030551132213525365",
            "extra": "mean: 46.49313266667024 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.523241606968313,
            "unit": "iter/sec",
            "range": "stddev: 0.003894734876568537",
            "extra": "mean: 51.22100213332791 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd2a5fe8a37bf76344cfb126eb59bf92421b9fd8",
          "message": "Merge pull request #143 from stac-utils/feat/algorithm-in-statistics-1.0\n\nenable algorithm in statistics endpoints",
          "timestamp": "2023-11-10T09:19:59+01:00",
          "tree_id": "a7dc62769e69bff4a0020ce3d1336812f6c25ca0",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/bd2a5fe8a37bf76344cfb126eb59bf92421b9fd8"
        },
        "date": 1699604717846,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.327855461364762,
            "unit": "iter/sec",
            "range": "stddev: 0.0024626709463587628",
            "extra": "mean: 231.06132099999854 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.913073653751589,
            "unit": "iter/sec",
            "range": "stddev: 0.003532731586328518",
            "extra": "mean: 112.1947421111113 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.040542324310625,
            "unit": "iter/sec",
            "range": "stddev: 0.004707538951016666",
            "extra": "mean: 99.59621380000101 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 22.23181408900801,
            "unit": "iter/sec",
            "range": "stddev: 0.0029555676197991878",
            "extra": "mean: 44.98058484999774 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 31.08850710664927,
            "unit": "iter/sec",
            "range": "stddev: 0.002507618787962129",
            "extra": "mean: 32.166227750000836 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 27.960816842614,
            "unit": "iter/sec",
            "range": "stddev: 0.002487701097992809",
            "extra": "mean: 35.76433426923131 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 25.292231723716004,
            "unit": "iter/sec",
            "range": "stddev: 0.0030957151606665423",
            "extra": "mean: 39.53783165217171 msec\nrounds: 23"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "e06ec4271fc00b035b184bb34a2f258cf4111943",
          "message": "update version",
          "timestamp": "2023-11-10T09:21:50+01:00",
          "tree_id": "d7fb2a2ef4f3d282da3b2c577b4d5c2197fc42d3",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/e06ec4271fc00b035b184bb34a2f258cf4111943"
        },
        "date": 1699604827290,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.314994643494925,
            "unit": "iter/sec",
            "range": "stddev: 0.007890747356913783",
            "extra": "mean: 231.74999800000933 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.740640077378847,
            "unit": "iter/sec",
            "range": "stddev: 0.003516534579408925",
            "extra": "mean: 114.40809724999923 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 9.94967056650729,
            "unit": "iter/sec",
            "range": "stddev: 0.004716384114961808",
            "extra": "mean: 100.50584019999746 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 21.488583339689352,
            "unit": "iter/sec",
            "range": "stddev: 0.004147034418386272",
            "extra": "mean: 46.53633905000163 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 29.5003930590098,
            "unit": "iter/sec",
            "range": "stddev: 0.0028883472758721032",
            "extra": "mean: 33.897853428586345 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 26.76836615693257,
            "unit": "iter/sec",
            "range": "stddev: 0.0031436629980399343",
            "extra": "mean: 37.35752844000217 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 24.792826934135608,
            "unit": "iter/sec",
            "range": "stddev: 0.0030632689007942587",
            "extra": "mean: 40.33424678261138 msec\nrounds: 23"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "7070461600d123d6f1fb0b614b9b623e97ca562c",
          "message": "1.0.0a4 -> 1.0.0",
          "timestamp": "2023-12-12T15:09:36+01:00",
          "tree_id": "b60c99b2e13ecb130a260cc02326fd5f7d62b5e8",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/7070461600d123d6f1fb0b614b9b623e97ca562c"
        },
        "date": 1702390429672,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.8935354713251606,
            "unit": "iter/sec",
            "range": "stddev: 0.0030836871465401874",
            "extra": "mean: 256.83598040000675 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.319992018814338,
            "unit": "iter/sec",
            "range": "stddev: 0.0034898352749363594",
            "extra": "mean: 107.29622922222386 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 12.519992550103066,
            "unit": "iter/sec",
            "range": "stddev: 0.003964977147196747",
            "extra": "mean: 79.87225200000363 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 21.740627371501,
            "unit": "iter/sec",
            "range": "stddev: 0.0032755230210969612",
            "extra": "mean: 45.99683270000128 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 28.946581161941307,
            "unit": "iter/sec",
            "range": "stddev: 0.0029263554095512127",
            "extra": "mean: 34.54639407692092 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 24.064223486879328,
            "unit": "iter/sec",
            "range": "stddev: 0.0030825214558640674",
            "extra": "mean: 41.55546513043463 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 24.049817310215587,
            "unit": "iter/sec",
            "range": "stddev: 0.003276621405447292",
            "extra": "mean: 41.58035743478318 msec\nrounds: 23"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b5014749770b7651f4b30d43720ff20bec913da",
          "message": "Merge pull request #148 from hrodmn/fix-map-endpoint\n\nuse the cellSize parameter instead of the _resolution method for the /map endpoint",
          "timestamp": "2024-01-08T22:17:10+01:00",
          "tree_id": "6a1597b52dc8b0e3144f63816acc3a5edb66d170",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/2b5014749770b7651f4b30d43720ff20bec913da"
        },
        "date": 1704748916023,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.856575392117585,
            "unit": "iter/sec",
            "range": "stddev: 0.005436810153753326",
            "extra": "mean: 205.90640919999714 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.951900666649422,
            "unit": "iter/sec",
            "range": "stddev: 0.003920029152197756",
            "extra": "mean: 83.66870072727424 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.626521684869685,
            "unit": "iter/sec",
            "range": "stddev: 0.0036145660949407805",
            "extra": "mean: 63.99376778571561 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.196962636393966,
            "unit": "iter/sec",
            "range": "stddev: 0.0031985936255481354",
            "extra": "mean: 38.172364249997294 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 31.881665635196065,
            "unit": "iter/sec",
            "range": "stddev: 0.003590330526987624",
            "extra": "mean: 31.365989827584187 msec\nrounds: 29"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 26.586197425334312,
            "unit": "iter/sec",
            "range": "stddev: 0.002950851975215706",
            "extra": "mean: 37.61350237499883 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 26.775912303179368,
            "unit": "iter/sec",
            "range": "stddev: 0.0027931364562379358",
            "extra": "mean: 37.347000120001894 msec\nrounds: 25"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "941af3fa99e556076f13662a155de884bc3db366",
          "message": "Merge pull request #149 from stac-utils/feature/update-titiler-version\n\nupdate titiler version and fix starlette breaking change",
          "timestamp": "2024-01-09T10:13:58+01:00",
          "tree_id": "ee0be11325a47a901e78bf5a07bec47d860c4e55",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/941af3fa99e556076f13662a155de884bc3db366"
        },
        "date": 1704792024523,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.012791189405806,
            "unit": "iter/sec",
            "range": "stddev: 0.005621021118485608",
            "extra": "mean: 199.4896580000045 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.01236517489271,
            "unit": "iter/sec",
            "range": "stddev: 0.005418514512999066",
            "extra": "mean: 83.24755245454246 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.497359005167606,
            "unit": "iter/sec",
            "range": "stddev: 0.003087450191802707",
            "extra": "mean: 64.5271235999985 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 25.81127717359301,
            "unit": "iter/sec",
            "range": "stddev: 0.0035024633596858",
            "extra": "mean: 38.74275547368418 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 32.08035171446338,
            "unit": "iter/sec",
            "range": "stddev: 0.0029693975631427372",
            "extra": "mean: 31.171728068964764 msec\nrounds: 29"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 26.335418009207118,
            "unit": "iter/sec",
            "range": "stddev: 0.0030205656064361914",
            "extra": "mean: 37.9716775199995 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 26.513295074315955,
            "unit": "iter/sec",
            "range": "stddev: 0.0030409608099258036",
            "extra": "mean: 37.71692644000041 msec\nrounds: 25"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be9cf4099667b3b327307a54dca99d52ec39b336",
          "message": "Merge pull request #150 from stac-utils/feature/add-point-endpoint\n\nFeature/add point endpoint",
          "timestamp": "2024-01-10T12:18:43+01:00",
          "tree_id": "9636c3d5ae48703feecf36e70255f5377282b4e9",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/be9cf4099667b3b327307a54dca99d52ec39b336"
        },
        "date": 1704885927663,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.990966380796493,
            "unit": "iter/sec",
            "range": "stddev: 0.005415693423719217",
            "extra": "mean: 200.36199880000254 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.073579621149442,
            "unit": "iter/sec",
            "range": "stddev: 0.002951458697033128",
            "extra": "mean: 82.82547772727546 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.89292338248027,
            "unit": "iter/sec",
            "range": "stddev: 0.002808726703149482",
            "extra": "mean: 62.921086066667925 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.74436702940725,
            "unit": "iter/sec",
            "range": "stddev: 0.0029178799983380797",
            "extra": "mean: 36.043352473677416 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 33.43025834997434,
            "unit": "iter/sec",
            "range": "stddev: 0.003258647077933348",
            "extra": "mean: 29.913020399998423 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 27.44777588262049,
            "unit": "iter/sec",
            "range": "stddev: 0.003261675792148392",
            "extra": "mean: 36.432824440000786 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 27.612143878309155,
            "unit": "iter/sec",
            "range": "stddev: 0.0028993684189269255",
            "extra": "mean: 36.21594920000234 msec\nrounds: 25"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d1493c445a2e8763dc61eaa486c8e967a29e87d3",
          "message": "Merge pull request #151 from stac-utils/patch/rename-point-endpoint\n\nrename point endpoint to with `/point` prefix",
          "timestamp": "2024-01-10T14:13:06+01:00",
          "tree_id": "56f51df8acf6fc5385d6d849cec9c505db4f7150",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/d1493c445a2e8763dc61eaa486c8e967a29e87d3"
        },
        "date": 1704892642917,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.979401103966184,
            "unit": "iter/sec",
            "range": "stddev: 0.0037012456178299796",
            "extra": "mean: 200.82736440000417 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.20536239912046,
            "unit": "iter/sec",
            "range": "stddev: 0.0031445362101981066",
            "extra": "mean: 81.93120099998521 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.809027846980646,
            "unit": "iter/sec",
            "range": "stddev: 0.0028356757171756463",
            "extra": "mean: 63.25499642857478 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.69318999899812,
            "unit": "iter/sec",
            "range": "stddev: 0.0040752970328014875",
            "extra": "mean: 37.4627386250026 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 31.292424634846117,
            "unit": "iter/sec",
            "range": "stddev: 0.004488607743465359",
            "extra": "mean: 31.956616071432062 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 26.687571105168413,
            "unit": "iter/sec",
            "range": "stddev: 0.0035355440003900997",
            "extra": "mean: 37.47062615999312 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 26.98616847609061,
            "unit": "iter/sec",
            "range": "stddev: 0.0031347898686231637",
            "extra": "mean: 37.056020045453536 msec\nrounds: 22"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "0c15e36ca08b2df011fda15da63eeb112fd6e29e",
          "message": "Bump version: 1.0.0 → 1.1.0",
          "timestamp": "2024-01-10T16:33:45+01:00",
          "tree_id": "0bbf99c4ca3955b37191735e4f9f79917adadfab",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/0c15e36ca08b2df011fda15da63eeb112fd6e29e"
        },
        "date": 1704901094358,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.104238065811779,
            "unit": "iter/sec",
            "range": "stddev: 0.004148457269953647",
            "extra": "mean: 195.9156268000129 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.451685372505162,
            "unit": "iter/sec",
            "range": "stddev: 0.0036361414610442543",
            "extra": "mean: 80.31041341665457 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.704273628938317,
            "unit": "iter/sec",
            "range": "stddev: 0.003719243054338092",
            "extra": "mean: 59.86491973333159 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.62822936481902,
            "unit": "iter/sec",
            "range": "stddev: 0.003932673987166917",
            "extra": "mean: 36.19486384000311 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 34.881723395496955,
            "unit": "iter/sec",
            "range": "stddev: 0.002418855908285614",
            "extra": "mean: 28.66830829032647 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 28.335614604601947,
            "unit": "iter/sec",
            "range": "stddev: 0.003512626831301473",
            "extra": "mean: 35.29127615384745 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 27.571996358080682,
            "unit": "iter/sec",
            "range": "stddev: 0.0028723734750446686",
            "extra": "mean: 36.26868316000355 msec\nrounds: 25"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48ba85c8f90f77b7b064b8f3ec23258e99087390",
          "message": "Merge pull request #152 from stac-utils/feature/more-precise-statistics\n\nupdate titiler version and use new options for better statistics",
          "timestamp": "2024-01-17T11:48:03+01:00",
          "tree_id": "7854a220a76a07ddaaa7498f0257facc2490be03",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/48ba85c8f90f77b7b064b8f3ec23258e99087390"
        },
        "date": 1705488716296,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.9321008623541305,
            "unit": "iter/sec",
            "range": "stddev: 0.004853394836109235",
            "extra": "mean: 202.7533556000094 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.13865834940494,
            "unit": "iter/sec",
            "range": "stddev: 0.0025754004996904343",
            "extra": "mean: 82.38142727272836 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.526763557908586,
            "unit": "iter/sec",
            "range": "stddev: 0.00284600717688858",
            "extra": "mean: 64.40492226666568 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 24.494468498468112,
            "unit": "iter/sec",
            "range": "stddev: 0.003307791147951274",
            "extra": "mean: 40.825543941177585 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 30.171978129776747,
            "unit": "iter/sec",
            "range": "stddev: 0.0032647706379280825",
            "extra": "mean: 33.143335703703805 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 25.03736051463643,
            "unit": "iter/sec",
            "range": "stddev: 0.0038327167946783872",
            "extra": "mean: 39.94031237499721 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 25.53932659637953,
            "unit": "iter/sec",
            "range": "stddev: 0.0032707075984460057",
            "extra": "mean: 39.15530020833676 msec\nrounds: 24"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "7c798f0cdc039a11a1887e4558204bb2e55598e3",
          "message": "Bump version: 1.1.0 → 1.2.0",
          "timestamp": "2024-01-17T12:25:36+01:00",
          "tree_id": "575067ac34cd711383de4e64d383063d3764ceae",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/7c798f0cdc039a11a1887e4558204bb2e55598e3"
        },
        "date": 1705490989688,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.102793160694985,
            "unit": "iter/sec",
            "range": "stddev: 0.004157986335211631",
            "extra": "mean: 195.9711021999965 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.912170114297929,
            "unit": "iter/sec",
            "range": "stddev: 0.003978181195876896",
            "extra": "mean: 83.94776018180944 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.222597366462372,
            "unit": "iter/sec",
            "range": "stddev: 0.0033434819856290013",
            "extra": "mean: 65.69181171428389 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 25.599747660391174,
            "unit": "iter/sec",
            "range": "stddev: 0.003768633426614713",
            "extra": "mean: 39.06288504348169 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 30.831349670909052,
            "unit": "iter/sec",
            "range": "stddev: 0.004311231959080733",
            "extra": "mean: 32.434519107139536 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 25.858027283403576,
            "unit": "iter/sec",
            "range": "stddev: 0.003515999620646764",
            "extra": "mean: 38.672710375003305 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 26.21063905740468,
            "unit": "iter/sec",
            "range": "stddev: 0.0025026008741940316",
            "extra": "mean: 38.15244633333323 msec\nrounds: 21"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8208cf7f6f2ff3651b44c91af6a26a8d10c61a0e",
          "message": "Merge pull request #153 from stac-utils/patch/fix-url-parsing-html-template\n\nbetter handle URL path when app if proxied",
          "timestamp": "2024-01-19T18:45:30+01:00",
          "tree_id": "f783b82fecbd3b7e1735f2c6354208fa7fac58ef",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/8208cf7f6f2ff3651b44c91af6a26a8d10c61a0e"
        },
        "date": 1705686567277,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.088402371450165,
            "unit": "iter/sec",
            "range": "stddev: 0.005637557271094072",
            "extra": "mean: 196.52533880000647 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.292915157712416,
            "unit": "iter/sec",
            "range": "stddev: 0.0035324322765405316",
            "extra": "mean: 81.34766954546276 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.29519704563624,
            "unit": "iter/sec",
            "range": "stddev: 0.003958892715529881",
            "extra": "mean: 61.36777586668055 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.183857230048186,
            "unit": "iter/sec",
            "range": "stddev: 0.0029119707340245953",
            "extra": "mean: 36.78653811110482 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 34.019379554369834,
            "unit": "iter/sec",
            "range": "stddev: 0.0031630857803134314",
            "extra": "mean: 29.395009935492745 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 28.111914826073146,
            "unit": "iter/sec",
            "range": "stddev: 0.0029751986513337726",
            "extra": "mean: 35.572105499996866 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 28.233310631755995,
            "unit": "iter/sec",
            "range": "stddev: 0.0025538450527969867",
            "extra": "mean: 35.419154807698305 msec\nrounds: 26"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "18e573cdbd3ea90828dcf1e2cf87601e1eb1ccef",
          "message": "Bump version: 1.2.0 → 1.2.1",
          "timestamp": "2024-01-19T18:45:43+01:00",
          "tree_id": "c4fa2af128f054aabbd98b9a24b51a23961e936e",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/18e573cdbd3ea90828dcf1e2cf87601e1eb1ccef"
        },
        "date": 1705686570451,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.0925646759073695,
            "unit": "iter/sec",
            "range": "stddev: 0.0038671133035914802",
            "extra": "mean: 196.36471280000478 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.47896818100794,
            "unit": "iter/sec",
            "range": "stddev: 0.0042377145270750625",
            "extra": "mean: 80.13483050000285 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.41952567652884,
            "unit": "iter/sec",
            "range": "stddev: 0.0028064909142955976",
            "extra": "mean: 60.903099133336504 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.67752247221769,
            "unit": "iter/sec",
            "range": "stddev: 0.002883163733337853",
            "extra": "mean: 36.13040151999826 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 35.08542168959403,
            "unit": "iter/sec",
            "range": "stddev: 0.0023121377686130986",
            "extra": "mean: 28.501866354839613 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 28.39037596828859,
            "unit": "iter/sec",
            "range": "stddev: 0.0030141084942353646",
            "extra": "mean: 35.223203846154675 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 28.625590358897313,
            "unit": "iter/sec",
            "range": "stddev: 0.002518704007120946",
            "extra": "mean: 34.933777346156404 msec\nrounds: 26"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "61d5324da2879d0f6ab7b6a0fca03cd54dd2a471",
          "message": "Merge pull request #155 from smohiudd/fix/db-connect-kwargs\n\nChange db connection kwargs default",
          "timestamp": "2024-02-21T14:51:42-05:00",
          "tree_id": "495941c837309a9c3c9d45326e5e4f1d39c1b845",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/61d5324da2879d0f6ab7b6a0fca03cd54dd2a471"
        },
        "date": 1708545347191,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.119331017289979,
            "unit": "iter/sec",
            "range": "stddev: 0.0010996228140166802",
            "extra": "mean: 195.33802299999934 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.269228102559818,
            "unit": "iter/sec",
            "range": "stddev: 0.002728708448147003",
            "extra": "mean: 81.5047199091003 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.121430929085705,
            "unit": "iter/sec",
            "range": "stddev: 0.0028898489272486945",
            "extra": "mean: 62.029233285727514 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.74886941205431,
            "unit": "iter/sec",
            "range": "stddev: 0.00306338188580368",
            "extra": "mean: 36.03750427271797 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 33.96709959187556,
            "unit": "iter/sec",
            "range": "stddev: 0.002582486879012987",
            "extra": "mean: 29.440252833338338 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 27.904266206630588,
            "unit": "iter/sec",
            "range": "stddev: 0.003078875085988459",
            "extra": "mean: 35.83681407692351 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 27.941708647924816,
            "unit": "iter/sec",
            "range": "stddev: 0.003135115453876646",
            "extra": "mean: 35.78879203846642 msec\nrounds: 26"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "10b6a2aeb45b694b9027895369c93b46303da6fd",
          "message": "Bump version: 1.2.1 → 1.2.2",
          "timestamp": "2024-02-21T14:58:46-05:00",
          "tree_id": "fe01380a2148ec816f32d3fb0f8f05f9b0df3d04",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/10b6a2aeb45b694b9027895369c93b46303da6fd"
        },
        "date": 1708545939984,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.04929515268183,
            "unit": "iter/sec",
            "range": "stddev: 0.0025746970353627456",
            "extra": "mean: 198.04744419998315 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.341727152525785,
            "unit": "iter/sec",
            "range": "stddev: 0.004365214099198895",
            "extra": "mean: 81.02593645455417 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.490930610573725,
            "unit": "iter/sec",
            "range": "stddev: 0.0038377652164212754",
            "extra": "mean: 64.55390093332578 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.952944067839915,
            "unit": "iter/sec",
            "range": "stddev: 0.0036764008111911197",
            "extra": "mean: 37.10169833332581 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 33.497436597290225,
            "unit": "iter/sec",
            "range": "stddev: 0.004416116596813622",
            "extra": "mean: 29.85303060715085 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 28.17735711603979,
            "unit": "iter/sec",
            "range": "stddev: 0.0035461165224051293",
            "extra": "mean: 35.48948880769077 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 28.26319832987422,
            "unit": "iter/sec",
            "range": "stddev: 0.0032392736981104618",
            "extra": "mean: 35.38169984615645 msec\nrounds: 26"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "144f2eae0f72a8fe7d08ea3aeb766a57b53029d0",
          "message": "Merge pull request #157 from stac-utils/patch/avoid-pydantic-settings-bug\n\nadd extra=ignore to pydantic settings",
          "timestamp": "2024-03-25T15:33:54+01:00",
          "tree_id": "1e6a1ef53ec529a3f177926cedcdff7ce0747d4a",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/144f2eae0f72a8fe7d08ea3aeb766a57b53029d0"
        },
        "date": 1711377496743,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.022558964218954,
            "unit": "iter/sec",
            "range": "stddev: 0.006997496505915478",
            "extra": "mean: 199.10169440001937 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.182858499466946,
            "unit": "iter/sec",
            "range": "stddev: 0.0035254663315692197",
            "extra": "mean: 82.08254245452777 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.869773921708907,
            "unit": "iter/sec",
            "range": "stddev: 0.004366993357865454",
            "extra": "mean: 63.01286993333027 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 28.145382238460762,
            "unit": "iter/sec",
            "range": "stddev: 0.0030722485384948013",
            "extra": "mean: 35.52980704001584 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 34.719101080802425,
            "unit": "iter/sec",
            "range": "stddev: 0.0023158361111258485",
            "extra": "mean: 28.80258903226443 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 28.274229384470924,
            "unit": "iter/sec",
            "range": "stddev: 0.0031340937170349407",
            "extra": "mean: 35.36789584614571 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 28.43797804685865,
            "unit": "iter/sec",
            "range": "stddev: 0.0026974187924028096",
            "extra": "mean: 35.16424403845629 msec\nrounds: 26"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "12794979d2f099dd58b6b8d83400a3c7d5a65051",
          "message": "Merge pull request #158 from stac-utils/dependabot/github_actions/all-ec64423157\n\nBump the all group with 7 updates",
          "timestamp": "2024-03-25T15:37:59+01:00",
          "tree_id": "1b9f0bb0c47165feb5a7d2288c1b6515a20a4f06",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/12794979d2f099dd58b6b8d83400a3c7d5a65051"
        },
        "date": 1711377760106,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.0729137348288,
            "unit": "iter/sec",
            "range": "stddev: 0.0028991515085876017",
            "extra": "mean: 197.1253706000084 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.34233237022318,
            "unit": "iter/sec",
            "range": "stddev: 0.004030763808497537",
            "extra": "mean: 81.02196327272603 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.891329377314417,
            "unit": "iter/sec",
            "range": "stddev: 0.004140305417437405",
            "extra": "mean: 62.927397466667884 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.251667493771986,
            "unit": "iter/sec",
            "range": "stddev: 0.003017314037042696",
            "extra": "mean: 36.695002249992115 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 33.85828535661307,
            "unit": "iter/sec",
            "range": "stddev: 0.0026603681617030257",
            "extra": "mean: 29.53486833333348 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 27.573737949854262,
            "unit": "iter/sec",
            "range": "stddev: 0.002858599266802289",
            "extra": "mean: 36.266392384616296 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 27.895450821920914,
            "unit": "iter/sec",
            "range": "stddev: 0.0025515025596013242",
            "extra": "mean: 35.848139052629186 msec\nrounds: 19"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "2d57d2e4c222f9a0ff274892e417a7235ab8e468",
          "message": "Bump version: 1.2.2 → 1.2.3",
          "timestamp": "2024-03-25T16:00:28+01:00",
          "tree_id": "88f0d93293654270872644dc48bd78cd88df86a2",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/2d57d2e4c222f9a0ff274892e417a7235ab8e468"
        },
        "date": 1711379092868,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.974077164115252,
            "unit": "iter/sec",
            "range": "stddev: 0.0044826507406381085",
            "extra": "mean: 201.04231739996976 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.866346470207704,
            "unit": "iter/sec",
            "range": "stddev: 0.00317668678887008",
            "extra": "mean: 84.27193681818194 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.174468719656778,
            "unit": "iter/sec",
            "range": "stddev: 0.00318269928961086",
            "extra": "mean: 65.90016550000298 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.341154908302666,
            "unit": "iter/sec",
            "range": "stddev: 0.002907428735636284",
            "extra": "mean: 37.96340758334793 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 32.548510209536296,
            "unit": "iter/sec",
            "range": "stddev: 0.0028920657511911393",
            "extra": "mean: 30.72337239284804 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 26.12685731623673,
            "unit": "iter/sec",
            "range": "stddev: 0.0028539808936295704",
            "extra": "mean: 38.274790875002886 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 26.328050781812138,
            "unit": "iter/sec",
            "range": "stddev: 0.003345351826497996",
            "extra": "mean: 37.98230291666016 msec\nrounds: 24"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ffe0b68c56eac9c2d5040d61a9022d4705807881",
          "message": "Merge pull request #160 from stac-utils/feature/deprecated-default-tilematrixset\n\nDeprecate default tilematrixset",
          "timestamp": "2024-03-25T20:16:55+01:00",
          "tree_id": "ff6343fa089ecd84ac255160699eec3244cec047",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/ffe0b68c56eac9c2d5040d61a9022d4705807881"
        },
        "date": 1711394483547,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.10452425071258,
            "unit": "iter/sec",
            "range": "stddev: 0.001433847366731103",
            "extra": "mean: 195.90464280004198 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.33383856538999,
            "unit": "iter/sec",
            "range": "stddev: 0.0036339775719132455",
            "extra": "mean: 81.07775975000209 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.756844676814199,
            "unit": "iter/sec",
            "range": "stddev: 0.0035799453737043",
            "extra": "mean: 63.46448292858245 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.883790403683744,
            "unit": "iter/sec",
            "range": "stddev: 0.0036397371971827945",
            "extra": "mean: 37.19713570832539 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 34.53819699225926,
            "unit": "iter/sec",
            "range": "stddev: 0.0026400516406208715",
            "extra": "mean: 28.953451166664003 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 28.02523343297698,
            "unit": "iter/sec",
            "range": "stddev: 0.002950446847462082",
            "extra": "mean: 35.68212919230536 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 28.252318884554242,
            "unit": "iter/sec",
            "range": "stddev: 0.0025331957190563846",
            "extra": "mean: 35.39532468418752 msec\nrounds: 19"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a1ace2fc74b143205d1dcd2155fb81b20683b193",
          "message": "Merge pull request #163 from stac-utils/feature/add-render-support\n\nadd render extension support",
          "timestamp": "2024-05-16T18:45:15+02:00",
          "tree_id": "bdde4b95ccf8fe08d47099e78ec8495c7ef41683",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/a1ace2fc74b143205d1dcd2155fb81b20683b193"
        },
        "date": 1715878157524,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.6434969603530485,
            "unit": "iter/sec",
            "range": "stddev: 0.001516196462355559",
            "extra": "mean: 215.35493799999585 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.149548125260704,
            "unit": "iter/sec",
            "range": "stddev: 0.003202849388461052",
            "extra": "mean: 89.68973349999487 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 14.531004823675413,
            "unit": "iter/sec",
            "range": "stddev: 0.002665187438381134",
            "extra": "mean: 68.81836542856945 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 25.15182662597152,
            "unit": "iter/sec",
            "range": "stddev: 0.0028485413144167674",
            "extra": "mean: 39.758543777787104 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 31.173785626094276,
            "unit": "iter/sec",
            "range": "stddev: 0.003272496029873164",
            "extra": "mean: 32.0782343214339 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 25.374557147784707,
            "unit": "iter/sec",
            "range": "stddev: 0.003807133877650444",
            "extra": "mean: 39.40955478260647 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 25.879405908600916,
            "unit": "iter/sec",
            "range": "stddev: 0.0030696846627961",
            "extra": "mean: 38.64076337500677 msec\nrounds: 24"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "bb314eeb3e36d186f41c50615ee11a6c511cd12c",
          "message": "Bump version: 1.2.3 → 1.3.0",
          "timestamp": "2024-05-17T08:53:00+02:00",
          "tree_id": "33887a208aff1525baf56e3eba589962b619c0e8",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/bb314eeb3e36d186f41c50615ee11a6c511cd12c"
        },
        "date": 1715929065095,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.688736308407341,
            "unit": "iter/sec",
            "range": "stddev: 0.0019375606529130412",
            "extra": "mean: 213.27708239998628 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.366161188434663,
            "unit": "iter/sec",
            "range": "stddev: 0.0037619495053305453",
            "extra": "mean: 87.98045210000396 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 14.404293468697853,
            "unit": "iter/sec",
            "range": "stddev: 0.0035009186010380193",
            "extra": "mean: 69.4237452307614 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 24.323122931092925,
            "unit": "iter/sec",
            "range": "stddev: 0.0037364963707822853",
            "extra": "mean: 41.11314171428506 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 29.421022392734425,
            "unit": "iter/sec",
            "range": "stddev: 0.0034007202637675923",
            "extra": "mean: 33.98930148147917 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 24.265333146646324,
            "unit": "iter/sec",
            "range": "stddev: 0.003754490245154876",
            "extra": "mean: 41.21105586956298 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 24.734964133390825,
            "unit": "iter/sec",
            "range": "stddev: 0.0033888477951269586",
            "extra": "mean: 40.42860117391703 msec\nrounds: 23"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2095eb202ef5ee02456c8ce76ce79a363a027182",
          "message": "Merge pull request #165 from stac-utils/dependabot/github_actions/all-bf940bc907\n\nBump docker/build-push-action from 5 to 6 in the all group",
          "timestamp": "2024-06-28T18:02:55+02:00",
          "tree_id": "30aedd2826c02e3e7c6e297e9563924fccb874de",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/2095eb202ef5ee02456c8ce76ce79a363a027182"
        },
        "date": 1719590816923,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.78792890652583,
            "unit": "iter/sec",
            "range": "stddev: 0.006682692796433244",
            "extra": "mean: 208.8585731999956 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.32806182593941,
            "unit": "iter/sec",
            "range": "stddev: 0.003463963088283591",
            "extra": "mean: 88.27635436365324 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 14.911185808695821,
            "unit": "iter/sec",
            "range": "stddev: 0.0029222719301315167",
            "extra": "mean: 67.06374750000269 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 25.781267429497493,
            "unit": "iter/sec",
            "range": "stddev: 0.004391301705028234",
            "extra": "mean: 38.787852565225535 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 32.15271598127464,
            "unit": "iter/sec",
            "range": "stddev: 0.003287924076663777",
            "extra": "mean: 31.101571655171778 msec\nrounds: 29"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 26.262799603471986,
            "unit": "iter/sec",
            "range": "stddev: 0.003903535987015426",
            "extra": "mean: 38.07667175999768 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 26.687951866857755,
            "unit": "iter/sec",
            "range": "stddev: 0.0034781296012749902",
            "extra": "mean: 37.470091559998764 msec\nrounds: 25"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e47cf6d1ddf913b6c95e2f69f77e451415241c90",
          "message": "Merge pull request #164 from stac-utils/patch/update-pydantic-Fields\n\nupdate pydantic Field to avoid deprecation",
          "timestamp": "2024-07-17T10:41:44+02:00",
          "tree_id": "44567ad3072bf0f4b78d423946f8636d2647c0fe",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/e47cf6d1ddf913b6c95e2f69f77e451415241c90"
        },
        "date": 1721205967017,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.395105810937854,
            "unit": "iter/sec",
            "range": "stddev: 0.011697102050587528",
            "extra": "mean: 227.52580779997515 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.024163036144943,
            "unit": "iter/sec",
            "range": "stddev: 0.005035540505830536",
            "extra": "mean: 90.70983409092358 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 14.366470842395795,
            "unit": "iter/sec",
            "range": "stddev: 0.0037758235558356134",
            "extra": "mean: 69.60651721430266 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 25.165605778772285,
            "unit": "iter/sec",
            "range": "stddev: 0.0025193297390828672",
            "extra": "mean: 39.736774421044174 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 32.00237797784523,
            "unit": "iter/sec",
            "range": "stddev: 0.0027860540978216415",
            "extra": "mean: 31.247677928567846 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 25.85282020265735,
            "unit": "iter/sec",
            "range": "stddev: 0.0029315033358565533",
            "extra": "mean: 38.680499541679104 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 26.68855068516197,
            "unit": "iter/sec",
            "range": "stddev: 0.002065148571530413",
            "extra": "mean: 37.46925083331595 msec\nrounds: 24"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2523169dff40e30cea1051fc32007fddcb5d39c3",
          "message": "Merge pull request #170 from stac-utils/patch/update-searches-model\n\nupdate search model for pgstac 0.9",
          "timestamp": "2024-08-01T20:40:08+02:00",
          "tree_id": "a512edd1012652e0771be707636491593ab2e7da",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/2523169dff40e30cea1051fc32007fddcb5d39c3"
        },
        "date": 1722537876813,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.390771698042269,
            "unit": "iter/sec",
            "range": "stddev: 0.00460208893100353",
            "extra": "mean: 227.7503976000105 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 10.42300516754175,
            "unit": "iter/sec",
            "range": "stddev: 0.004914560686876836",
            "extra": "mean: 95.94161989999748 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 13.943646766608499,
            "unit": "iter/sec",
            "range": "stddev: 0.004064200458908511",
            "extra": "mean: 71.71724992307944 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 22.14838467567025,
            "unit": "iter/sec",
            "range": "stddev: 0.0061122012564945715",
            "extra": "mean: 45.150019499999416 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 29.109679077122063,
            "unit": "iter/sec",
            "range": "stddev: 0.003607727351087623",
            "extra": "mean: 34.35283492307279 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 23.862257746345648,
            "unit": "iter/sec",
            "range": "stddev: 0.003627945483672226",
            "extra": "mean: 41.90718290909181 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 23.93275334930989,
            "unit": "iter/sec",
            "range": "stddev: 0.003950241620377645",
            "extra": "mean: 41.78374236363554 msec\nrounds: 22"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3582099724721752370e3e75459799d67aa4829f",
          "message": "Merge pull request #177 from stac-utils/patch/update-ci\n\nPatch/update ci",
          "timestamp": "2024-08-22T17:25:21+02:00",
          "tree_id": "d2158d1b78d34a73ce4e087247a4ca9408480424",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/3582099724721752370e3e75459799d67aa4829f"
        },
        "date": 1724340551077,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.8509420363874662,
            "unit": "iter/sec",
            "range": "stddev: 0.010249559048479013",
            "extra": "mean: 259.6767208000074 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.47452409540885,
            "unit": "iter/sec",
            "range": "stddev: 0.005199487683702892",
            "extra": "mean: 118.00072650000004 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.522572135218033,
            "unit": "iter/sec",
            "range": "stddev: 0.004115577111321165",
            "extra": "mean: 95.0337984999976 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.06111119667381,
            "unit": "iter/sec",
            "range": "stddev: 0.004916736063989323",
            "extra": "mean: 66.39616340000505 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 17.614712318556126,
            "unit": "iter/sec",
            "range": "stddev: 0.004390699494524057",
            "extra": "mean: 56.77072562499674 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 15.8184836175918,
            "unit": "iter/sec",
            "range": "stddev: 0.0034665874723311335",
            "extra": "mean: 63.21718466667031 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.867692186724758,
            "unit": "iter/sec",
            "range": "stddev: 0.0032868533795963046",
            "extra": "mean: 63.02113680000805 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d353b9df7b8b2ff164258d94c014386a34d3ec89",
          "message": "Merge pull request #178 from stac-utils/feature/add-exclude-paths-cachecontrol\n\nadd cachecontrol_exclude_paths in ApiSettings",
          "timestamp": "2024-08-23T00:53:58+02:00",
          "tree_id": "a4a0345e8af7ebeff87be4202928e96a6c608424",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/d353b9df7b8b2ff164258d94c014386a34d3ec89"
        },
        "date": 1724367502857,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.9884032580631197,
            "unit": "iter/sec",
            "range": "stddev: 0.010858023805875002",
            "extra": "mean: 250.7269038000004 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.78892620298006,
            "unit": "iter/sec",
            "range": "stddev: 0.0040567888499914205",
            "extra": "mean: 113.77954222222621 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.939338175530008,
            "unit": "iter/sec",
            "range": "stddev: 0.003500365453624698",
            "extra": "mean: 91.41320836363579 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.200312955702024,
            "unit": "iter/sec",
            "range": "stddev: 0.003310850780497118",
            "extra": "mean: 61.72720259999854 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 18.557360150097814,
            "unit": "iter/sec",
            "range": "stddev: 0.0026418849059582318",
            "extra": "mean: 53.88697486666653 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.361453098772024,
            "unit": "iter/sec",
            "range": "stddev: 0.002924153907591438",
            "extra": "mean: 61.119265749999485 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 16.76875319417335,
            "unit": "iter/sec",
            "range": "stddev: 0.0033259505607251692",
            "extra": "mean: 59.63472587499652 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c4a0915399adc2c8192388f9caa2e03f43745431",
          "message": "Merge pull request #186 from zstatmanweil/pgstac-settings\n\nAllow pgstac parameters for geojsonsearch to be globally set in Settings",
          "timestamp": "2024-08-30T15:18:44+02:00",
          "tree_id": "5b5e82c78c0dc505537884f780ebd9430defe189",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/c4a0915399adc2c8192388f9caa2e03f43745431"
        },
        "date": 1725024165242,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.064323654148877,
            "unit": "iter/sec",
            "range": "stddev: 0.004353601811506807",
            "extra": "mean: 246.04339740000682 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.55314176189609,
            "unit": "iter/sec",
            "range": "stddev: 0.0049808125942115075",
            "extra": "mean: 116.91610262499808 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.616680227078325,
            "unit": "iter/sec",
            "range": "stddev: 0.004470375625716558",
            "extra": "mean: 94.19140245455021 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.88018650821697,
            "unit": "iter/sec",
            "range": "stddev: 0.004446749885041133",
            "extra": "mean: 62.9715526000003 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 18.241318494861897,
            "unit": "iter/sec",
            "range": "stddev: 0.003114076233553978",
            "extra": "mean: 54.820598647059086 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.014657673805136,
            "unit": "iter/sec",
            "range": "stddev: 0.0034864355030675355",
            "extra": "mean: 62.44279586666911 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 16.299373788708397,
            "unit": "iter/sec",
            "range": "stddev: 0.0036665018983231623",
            "extra": "mean: 61.352050266665024 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a2280a97b040189239c6870dc67c3eac2a745833",
          "message": "Merge pull request #187 from stac-utils/feature/add-external-and-assets-endpoints\n\nFeature/add external and assets endpoints",
          "timestamp": "2024-09-03T12:57:54+02:00",
          "tree_id": "4e68f398a4202e737e4e073420308985ce4a52a2",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/a2280a97b040189239c6870dc67c3eac2a745833"
        },
        "date": 1725361314994,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.9575251677783845,
            "unit": "iter/sec",
            "range": "stddev: 0.004965201056081449",
            "extra": "mean: 252.68316880000157 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.58756770266539,
            "unit": "iter/sec",
            "range": "stddev: 0.004681909682391005",
            "extra": "mean: 116.44740800001172 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.645980770874537,
            "unit": "iter/sec",
            "range": "stddev: 0.003933798701371202",
            "extra": "mean: 93.93216289999486 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.738770208820698,
            "unit": "iter/sec",
            "range": "stddev: 0.004133020818466837",
            "extra": "mean: 63.537365800001076 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 17.66441211583889,
            "unit": "iter/sec",
            "range": "stddev: 0.0036028064170984335",
            "extra": "mean: 56.61099805882272 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 15.67267986748735,
            "unit": "iter/sec",
            "range": "stddev: 0.0060860984710864405",
            "extra": "mean: 63.80529739999853 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 16.030826484200563,
            "unit": "iter/sec",
            "range": "stddev: 0.003643027013828016",
            "extra": "mean: 62.37981559999829 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba3c3feb4b2e245e3b5ae950696d2f73a2eab5f8",
          "message": "Merge pull request #188 from stac-utils/patch/switch-to-pytest-postgresql\n\nswitch to pytest-postgresql",
          "timestamp": "2024-09-03T15:40:04+02:00",
          "tree_id": "a038aa8d6f041d31fdef500c59e85b24bd7f0737",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/ba3c3feb4b2e245e3b5ae950696d2f73a2eab5f8"
        },
        "date": 1725371035508,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.9380546430493584,
            "unit": "iter/sec",
            "range": "stddev: 0.005317570835781217",
            "extra": "mean: 253.9324845999772 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.271674984167555,
            "unit": "iter/sec",
            "range": "stddev: 0.003009335879478299",
            "extra": "mean: 120.89449862501311 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.313712747260878,
            "unit": "iter/sec",
            "range": "stddev: 0.004045177223703337",
            "extra": "mean: 96.95829469999353 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 14.761093073997401,
            "unit": "iter/sec",
            "range": "stddev: 0.005489788328733566",
            "extra": "mean: 67.74566050000479 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 16.948527601326028,
            "unit": "iter/sec",
            "range": "stddev: 0.004514426351480194",
            "extra": "mean: 59.00217549999809 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 15.301112536855205,
            "unit": "iter/sec",
            "range": "stddev: 0.0030779945038376046",
            "extra": "mean: 65.3547248666617 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.183944114452808,
            "unit": "iter/sec",
            "range": "stddev: 0.004143625195841926",
            "extra": "mean: 65.8590411333345 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "15cb63c07782df801fae49d91164f2c714aa3532",
          "message": "Merge pull request #190 from stac-utils/patch/read-only-pgstac\n\nadd check for read-only pgstac database",
          "timestamp": "2024-09-05T12:27:29+02:00",
          "tree_id": "eac3bed3d3b3de2a2557f23f5963a212d9e7b7b7",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/15cb63c07782df801fae49d91164f2c714aa3532"
        },
        "date": 1725532293238,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.9501192466737405,
            "unit": "iter/sec",
            "range": "stddev: 0.004089320383097411",
            "extra": "mean: 253.15691440000592 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.372602154377857,
            "unit": "iter/sec",
            "range": "stddev: 0.004700179197517284",
            "extra": "mean: 119.43718112500079 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.55494986855171,
            "unit": "iter/sec",
            "range": "stddev: 0.006136452986502329",
            "extra": "mean: 94.74227850001284 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.550216885041156,
            "unit": "iter/sec",
            "range": "stddev: 0.003836168579491439",
            "extra": "mean: 64.30778473334158 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 17.587499080431503,
            "unit": "iter/sec",
            "range": "stddev: 0.004474013086190436",
            "extra": "mean: 56.85856729412067 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 15.537328825597372,
            "unit": "iter/sec",
            "range": "stddev: 0.00397836583035833",
            "extra": "mean: 64.36112740000226 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.932946073233866,
            "unit": "iter/sec",
            "range": "stddev: 0.0032429412447198226",
            "extra": "mean: 62.76303173334176 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "484d066fd172480a75b3e063041aad8ea472e1c3",
          "message": "Merge pull request #191 from stac-utils/patch/tests-multi-pgstac-version-and-fix-ro\n\nenable multi pgstac version testing and handle =<0.8.2 pgstac version",
          "timestamp": "2024-09-05T21:49:33+02:00",
          "tree_id": "8ac9f87ed9752560277fb2b9dd5a143ff5e3fe9e",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/484d066fd172480a75b3e063041aad8ea472e1c3"
        },
        "date": 1725566041896,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.9859064057312255,
            "unit": "iter/sec",
            "range": "stddev: 0.004659359621959488",
            "extra": "mean: 250.88396419999415 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.787526691988946,
            "unit": "iter/sec",
            "range": "stddev: 0.0036891781777446445",
            "extra": "mean: 113.79766287499749 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.758116193765279,
            "unit": "iter/sec",
            "range": "stddev: 0.003971525095465446",
            "extra": "mean: 92.95307672727465 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.766422477505731,
            "unit": "iter/sec",
            "range": "stddev: 0.0037690818840366226",
            "extra": "mean: 63.42592946667007 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 18.127759342214677,
            "unit": "iter/sec",
            "range": "stddev: 0.0037388119660807426",
            "extra": "mean: 55.16401564705622 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.17883946773888,
            "unit": "iter/sec",
            "range": "stddev: 0.003264556428178012",
            "extra": "mean: 61.80913049999859 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 16.285807708551204,
            "unit": "iter/sec",
            "range": "stddev: 0.0038694891260814958",
            "extra": "mean: 61.40315653333725 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c56e1f9d33aa6723b76729e10d4f231c2f31db2",
          "message": "Merge pull request #192 from stac-utils/feature/add-more-collections-parameters\n\nadd ids, bbox and datetime parameters to the collections endpoints",
          "timestamp": "2024-09-05T23:25:30+02:00",
          "tree_id": "75da6c2bf778dec9d38627fa932d8194296087ce",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/6c56e1f9d33aa6723b76729e10d4f231c2f31db2"
        },
        "date": 1725571821228,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.991628035996556,
            "unit": "iter/sec",
            "range": "stddev: 0.004094050784253072",
            "extra": "mean: 250.52434520000023 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.592985001118487,
            "unit": "iter/sec",
            "range": "stddev: 0.005378689915541577",
            "extra": "mean: 116.37399575000273 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.436753575994816,
            "unit": "iter/sec",
            "range": "stddev: 0.005609199880079651",
            "extra": "mean: 95.81523533333798 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 14.989366864346659,
            "unit": "iter/sec",
            "range": "stddev: 0.004205298104843871",
            "extra": "mean: 66.71395857143077 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 17.872238046014925,
            "unit": "iter/sec",
            "range": "stddev: 0.003913011846116271",
            "extra": "mean: 55.95270147059035 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 15.423934346983412,
            "unit": "iter/sec",
            "range": "stddev: 0.004121573231845095",
            "extra": "mean: 64.83430086666431 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.444865360843204,
            "unit": "iter/sec",
            "range": "stddev: 0.0037608569028174093",
            "extra": "mean: 64.74643686666657 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aa441152b095ce1294eb6baf884c58ea4b1c025d",
          "message": "Merge pull request #193 from stac-utils/feature/switch-to-mkdocstrings\n\nswitch to mkdocstrings",
          "timestamp": "2024-09-06T11:36:33+02:00",
          "tree_id": "5d07d8952d702918258c5bf220863f14504afbde",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/aa441152b095ce1294eb6baf884c58ea4b1c025d"
        },
        "date": 1725615660746,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.938807850276372,
            "unit": "iter/sec",
            "range": "stddev: 0.005995950693102152",
            "extra": "mean: 253.8839257999939 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.467745473669801,
            "unit": "iter/sec",
            "range": "stddev: 0.004093080885959114",
            "extra": "mean: 118.0951887500008 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.471480266408836,
            "unit": "iter/sec",
            "range": "stddev: 0.006646178743755634",
            "extra": "mean: 95.4974821666686 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.157171302605823,
            "unit": "iter/sec",
            "range": "stddev: 0.003922118397291482",
            "extra": "mean: 65.97537100000181 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 17.603650748643215,
            "unit": "iter/sec",
            "range": "stddev: 0.0037003666702724357",
            "extra": "mean: 56.80639852941153 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 15.8427059265665,
            "unit": "iter/sec",
            "range": "stddev: 0.0006835586784788722",
            "extra": "mean: 63.12053033333835 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.78495759122777,
            "unit": "iter/sec",
            "range": "stddev: 0.002182524780586326",
            "extra": "mean: 63.35145306666731 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "a66493516cc8271674724daf73802e5254675b2f",
          "message": "Bump version: 1.3.1 → 1.4.0",
          "timestamp": "2024-09-06T11:51:32+02:00",
          "tree_id": "c9eb451a58494a643ac45834b9678ac7fe8c2cf8",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/a66493516cc8271674724daf73802e5254675b2f"
        },
        "date": 1725616565771,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.930139321159451,
            "unit": "iter/sec",
            "range": "stddev: 0.002915475111089344",
            "extra": "mean: 254.44390600000023 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.421318851629925,
            "unit": "iter/sec",
            "range": "stddev: 0.0032648314942081134",
            "extra": "mean: 118.74624599998995 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.4323784988212,
            "unit": "iter/sec",
            "range": "stddev: 0.0044015077176807645",
            "extra": "mean: 95.8554178333344 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.378490892167902,
            "unit": "iter/sec",
            "range": "stddev: 0.0037179484693804247",
            "extra": "mean: 65.02588628571411 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 17.38978884774071,
            "unit": "iter/sec",
            "range": "stddev: 0.002920039253481462",
            "extra": "mean: 57.505011058827236 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 15.444927239370502,
            "unit": "iter/sec",
            "range": "stddev: 0.0030849684475468516",
            "extra": "mean: 64.74617746666429 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.658537766094769,
            "unit": "iter/sec",
            "range": "stddev: 0.0028923970501664826",
            "extra": "mean: 63.86292353333829 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "12e54c03b17189efa795db5963a99f6217f7a58f",
          "message": "Merge pull request #205 from stac-utils/feature/update-for-titiler-0.19\n\nupdate for titiler 0.19",
          "timestamp": "2024-11-28T16:03:58+01:00",
          "tree_id": "de4f1d3af8ecf926e27efe86b772e44f072339d6",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/12e54c03b17189efa795db5963a99f6217f7a58f"
        },
        "date": 1732806507327,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.886345036404542,
            "unit": "iter/sec",
            "range": "stddev: 0.007790063978532519",
            "extra": "mean: 257.31117300000506 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.448864693312002,
            "unit": "iter/sec",
            "range": "stddev: 0.0011934240016917513",
            "extra": "mean: 118.35909749999729 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.534172818700894,
            "unit": "iter/sec",
            "range": "stddev: 0.0030807729351780195",
            "extra": "mean: 94.92914319999954 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.284183952428373,
            "unit": "iter/sec",
            "range": "stddev: 0.0034869336261507014",
            "extra": "mean: 65.42711100000328 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 17.86134756416999,
            "unit": "iter/sec",
            "range": "stddev: 0.003109035959520804",
            "extra": "mean: 55.98681714284583 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 15.807345120216985,
            "unit": "iter/sec",
            "range": "stddev: 0.0029773499885220765",
            "extra": "mean: 63.261730062503574 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 15.717485894704174,
            "unit": "iter/sec",
            "range": "stddev: 0.0042173348034722355",
            "extra": "mean: 63.623406866675694 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "271cddb88f9447099b9228cf815259b32930ee8a",
          "message": "Bump version: 1.4.0 → 1.5.0",
          "timestamp": "2024-11-28T16:35:53+01:00",
          "tree_id": "1a0f5b3e110e015727a3c548775d782a37aee2fa",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/271cddb88f9447099b9228cf815259b32930ee8a"
        },
        "date": 1732808429253,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.8601762064359963,
            "unit": "iter/sec",
            "range": "stddev: 0.0036201672892803563",
            "extra": "mean: 259.05553180000425 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.613800081680541,
            "unit": "iter/sec",
            "range": "stddev: 0.003264892598233714",
            "extra": "mean: 116.09278025000336 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.57961693528291,
            "unit": "iter/sec",
            "range": "stddev: 0.00427212502685629",
            "extra": "mean: 94.52138069999592 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.256202270365131,
            "unit": "iter/sec",
            "range": "stddev: 0.004492490418518522",
            "extra": "mean: 65.54711207142816 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 18.004737415512572,
            "unit": "iter/sec",
            "range": "stddev: 0.000985747638263516",
            "extra": "mean: 55.54093774999558 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.17680352429789,
            "unit": "iter/sec",
            "range": "stddev: 0.0024192563545426308",
            "extra": "mean: 61.816909533331454 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 16.31301203581722,
            "unit": "iter/sec",
            "range": "stddev: 0.0034880086086456425",
            "extra": "mean: 61.30075781249822 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "d0d2f868801f3c47b0a34f70472687aec3a32cbd",
          "message": "update build backend",
          "timestamp": "2024-11-28T23:14:25+01:00",
          "tree_id": "179873d320ddfe8739f6e95c21ed8f5ca3e35001",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/d0d2f868801f3c47b0a34f70472687aec3a32cbd"
        },
        "date": 1732832331030,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.9825947768365952,
            "unit": "iter/sec",
            "range": "stddev: 0.006417356205036935",
            "extra": "mean: 251.09258060000457 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.772302676280175,
            "unit": "iter/sec",
            "range": "stddev: 0.002475644085395324",
            "extra": "mean: 113.99515462501597 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.736485038249862,
            "unit": "iter/sec",
            "range": "stddev: 0.004338076155951703",
            "extra": "mean: 93.14035240000749 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 15.767925634201392,
            "unit": "iter/sec",
            "range": "stddev: 0.005012889292376414",
            "extra": "mean: 63.41988307142645 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 18.494924523735456,
            "unit": "iter/sec",
            "range": "stddev: 0.0035497406249403512",
            "extra": "mean: 54.06888785713347 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.297099231741303,
            "unit": "iter/sec",
            "range": "stddev: 0.003436192423873304",
            "extra": "mean: 61.36061306249729 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 16.46414378928668,
            "unit": "iter/sec",
            "range": "stddev: 0.0037005469900337116",
            "extra": "mean: 60.738050687501044 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cfb4c8725cd921774fda37a7dee1bfeea8345b5e",
          "message": "Merge pull request #208 from stac-utils/feature/remove-python3.8-add-3.13\n\nremove python 3.8 and add python 3.13",
          "timestamp": "2025-01-13T10:57:29+01:00",
          "tree_id": "0eab1494fbbd8c92f2d4c8c0e76dc1b401360878",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/cfb4c8725cd921774fda37a7dee1bfeea8345b5e"
        },
        "date": 1736762559874,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.185839850289609,
            "unit": "iter/sec",
            "range": "stddev: 0.002088139411963734",
            "extra": "mean: 238.90068320000637 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.29134763568497,
            "unit": "iter/sec",
            "range": "stddev: 0.005505807340551629",
            "extra": "mean: 107.62701377777893 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.949466345578015,
            "unit": "iter/sec",
            "range": "stddev: 0.005244295997116864",
            "extra": "mean: 83.68574554545334 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.784375153276166,
            "unit": "iter/sec",
            "range": "stddev: 0.0033721645271968977",
            "extra": "mean: 56.229133235293 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.344903181739266,
            "unit": "iter/sec",
            "range": "stddev: 0.0042931196640869865",
            "extra": "mean: 49.15235973683857 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.871741930196674,
            "unit": "iter/sec",
            "range": "stddev: 0.002663231902696807",
            "extra": "mean: 55.95425470588111 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.489569390567368,
            "unit": "iter/sec",
            "range": "stddev: 0.007332570968928304",
            "extra": "mean: 57.17693658823464 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "35bc5eb6ad84f52710b683dc981a27a038ed417d",
          "message": "Merge pull request #206 from stac-utils/dependabot/github_actions/all-d109cd9e8b\n\nBump codecov/codecov-action from 4 to 5 in the all group",
          "timestamp": "2025-01-13T10:58:09+01:00",
          "tree_id": "bd93165ee43293b6d8f4b7f6d6f0a10c4af492ca",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/35bc5eb6ad84f52710b683dc981a27a038ed417d"
        },
        "date": 1736762579965,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.246767976210312,
            "unit": "iter/sec",
            "range": "stddev: 0.00599629164359797",
            "extra": "mean: 235.473189399994 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.342312872431668,
            "unit": "iter/sec",
            "range": "stddev: 0.0033966423771287333",
            "extra": "mean: 107.03987477778772 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.8521371204211,
            "unit": "iter/sec",
            "range": "stddev: 0.0036584244844678634",
            "extra": "mean: 84.37296918182048 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.56773049639638,
            "unit": "iter/sec",
            "range": "stddev: 0.0032621262767050987",
            "extra": "mean: 56.92254900000471 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.153626512606312,
            "unit": "iter/sec",
            "range": "stddev: 0.0044177022060922526",
            "extra": "mean: 49.61886136842365 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.601402922096756,
            "unit": "iter/sec",
            "range": "stddev: 0.0022535589669361125",
            "extra": "mean: 56.81365311765021 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.320422269450535,
            "unit": "iter/sec",
            "range": "stddev: 0.004951805566462652",
            "extra": "mean: 57.73531294117367 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "f422bd26af1deeaef3260be4ccc4fa1c01e57e13",
          "message": "Bump version: 1.5.0 → 1.6.0",
          "timestamp": "2025-01-13T16:55:40+01:00",
          "tree_id": "22f9f8d48ef45fccfd758837c6d1127022c7a449",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/f422bd26af1deeaef3260be4ccc4fa1c01e57e13"
        },
        "date": 1736784072807,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.209399674840555,
            "unit": "iter/sec",
            "range": "stddev: 0.004062404559319385",
            "extra": "mean: 237.56356659999938 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.16254881107366,
            "unit": "iter/sec",
            "range": "stddev: 0.003925171398304687",
            "extra": "mean: 109.13993699999953 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.366806446180476,
            "unit": "iter/sec",
            "range": "stddev: 0.010153068961215555",
            "extra": "mean: 87.97545772726907 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.28147385671772,
            "unit": "iter/sec",
            "range": "stddev: 0.003560190336245658",
            "extra": "mean: 57.86543487500495 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.18459616325879,
            "unit": "iter/sec",
            "range": "stddev: 0.0033682979361170473",
            "extra": "mean: 49.54273010526017 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.957782590456986,
            "unit": "iter/sec",
            "range": "stddev: 0.0022370645103040932",
            "extra": "mean: 55.68616252941016 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.749939098131968,
            "unit": "iter/sec",
            "range": "stddev: 0.00451685140302089",
            "extra": "mean: 56.338221470587555 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2534665e3c46f9986830db8043d2237901c2af65",
          "message": "Merge pull request #213 from stac-utils/feature/update-for-titiler0.20\n\nupdate from titiler 0.20",
          "timestamp": "2025-01-13T16:53:35+01:00",
          "tree_id": "ce1ad2463b922858cef88e770be6549a32318291",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/2534665e3c46f9986830db8043d2237901c2af65"
        },
        "date": 1736784182393,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.2301988278308835,
            "unit": "iter/sec",
            "range": "stddev: 0.004004998521362798",
            "extra": "mean: 236.395507799989 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.362072158361087,
            "unit": "iter/sec",
            "range": "stddev: 0.003767593114572627",
            "extra": "mean: 106.81395988888198 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.977966426221608,
            "unit": "iter/sec",
            "range": "stddev: 0.0037749777279288002",
            "extra": "mean: 83.48662572728927 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 18.257479167216047,
            "unit": "iter/sec",
            "range": "stddev: 0.003564400659600017",
            "extra": "mean: 54.77207399998818 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.91426610821335,
            "unit": "iter/sec",
            "range": "stddev: 0.00395843394456144",
            "extra": "mean: 47.81425247368755 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 18.380545911705333,
            "unit": "iter/sec",
            "range": "stddev: 0.0022747978991917005",
            "extra": "mean: 54.4053481764743 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.06802944261165,
            "unit": "iter/sec",
            "range": "stddev: 0.004945165589722626",
            "extra": "mean: 55.346378705892484 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "07f4a71b130e6bb9e7f682219be08fc204d749dd",
          "message": "Merge pull request #216 from stac-utils/feature/lock-and-titiler-version\n\nupdate titiler requirement and add lock to Cache",
          "timestamp": "2025-02-13T18:07:47+01:00",
          "tree_id": "a41d0013da9e580e233f11ca062bcfa84e405304",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/07f4a71b130e6bb9e7f682219be08fc204d749dd"
        },
        "date": 1739466764217,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.150002807642928,
            "unit": "iter/sec",
            "range": "stddev: 0.004026457617693486",
            "extra": "mean: 240.9636923999983 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.212884725383299,
            "unit": "iter/sec",
            "range": "stddev: 0.0033547041267275356",
            "extra": "mean: 108.54363533332882 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.588369017389022,
            "unit": "iter/sec",
            "range": "stddev: 0.004687974052534334",
            "extra": "mean: 86.2934204545473 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.228687690969796,
            "unit": "iter/sec",
            "range": "stddev: 0.0038994638223579983",
            "extra": "mean: 58.042726058824414 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.524548921457118,
            "unit": "iter/sec",
            "range": "stddev: 0.004321141074069952",
            "extra": "mean: 48.72214263157634 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.708944162780668,
            "unit": "iter/sec",
            "range": "stddev: 0.003333745148204099",
            "extra": "mean: 56.46864041176012 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.948913881552727,
            "unit": "iter/sec",
            "range": "stddev: 0.0030266628915788137",
            "extra": "mean: 55.71367752941114 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "69dd1860fd37550102cb9237fdf4a46a8dd2e7ef",
          "message": "Merge pull request #217 from stac-utils/refactor/docker-images\n\nunify docker images",
          "timestamp": "2025-02-13T18:53:14+01:00",
          "tree_id": "55d1160f2029c72a073dfe7574c9c1b7476fbfc9",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/69dd1860fd37550102cb9237fdf4a46a8dd2e7ef"
        },
        "date": 1739469499466,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.9317672400367862,
            "unit": "iter/sec",
            "range": "stddev: 0.025621431402954146",
            "extra": "mean: 254.33855539999968 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.953225119860189,
            "unit": "iter/sec",
            "range": "stddev: 0.0035929578178406202",
            "extra": "mean: 111.69159566665915 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.270488454466157,
            "unit": "iter/sec",
            "range": "stddev: 0.006879485215851147",
            "extra": "mean: 88.72729909090408 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.53329030488741,
            "unit": "iter/sec",
            "range": "stddev: 0.003919644296026683",
            "extra": "mean: 57.03436049999411 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.73274964873675,
            "unit": "iter/sec",
            "range": "stddev: 0.0027536981697934854",
            "extra": "mean: 48.23286910527713 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.90265899484885,
            "unit": "iter/sec",
            "range": "stddev: 0.0008526772815781615",
            "extra": "mean: 55.85762429411917 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.796284470150788,
            "unit": "iter/sec",
            "range": "stddev: 0.00392157834035508",
            "extra": "mean: 56.19150456249855 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "a95628274286af27e1beb87984ddfbd44d2da1c7",
          "message": "fix docker release",
          "timestamp": "2025-02-13T18:57:53+01:00",
          "tree_id": "cc6ff38d96766b26650b0f2cc4ae050e29be6169",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/a95628274286af27e1beb87984ddfbd44d2da1c7"
        },
        "date": 1739469759901,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.945891271463108,
            "unit": "iter/sec",
            "range": "stddev: 0.02658146657422327",
            "extra": "mean: 253.4281690000057 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.110189574045876,
            "unit": "iter/sec",
            "range": "stddev: 0.003727405661330095",
            "extra": "mean: 109.76719988889272 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.644473283310576,
            "unit": "iter/sec",
            "range": "stddev: 0.0036671392735106016",
            "extra": "mean: 85.87764990909879 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.23168463087722,
            "unit": "iter/sec",
            "range": "stddev: 0.004016635647965399",
            "extra": "mean: 58.03263125000058 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.712263083714312,
            "unit": "iter/sec",
            "range": "stddev: 0.0028234619470718756",
            "extra": "mean: 48.28057638888734 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 18.10972501288184,
            "unit": "iter/sec",
            "range": "stddev: 0.00028970957454915204",
            "extra": "mean: 55.21894999999605 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.512537669003876,
            "unit": "iter/sec",
            "range": "stddev: 0.004976978482288895",
            "extra": "mean: 57.101947124998276 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "b2aa992554f93acda41473a5eb5e9688ee0a460b",
          "message": "Bump version: 1.6.0 → 1.7.0",
          "timestamp": "2025-02-13T19:05:01+01:00",
          "tree_id": "e0f283a80476755b563f7edc5e3f66520679d4a6",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/b2aa992554f93acda41473a5eb5e9688ee0a460b"
        },
        "date": 1739470209115,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.755362153937455,
            "unit": "iter/sec",
            "range": "stddev: 0.03152628933646748",
            "extra": "mean: 266.2859023999886 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.590128200619654,
            "unit": "iter/sec",
            "range": "stddev: 0.005662053049080378",
            "extra": "mean: 116.41269799999776 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.86701033172028,
            "unit": "iter/sec",
            "range": "stddev: 0.005014600044324898",
            "extra": "mean: 92.02162963635435 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.090184048492024,
            "unit": "iter/sec",
            "range": "stddev: 0.004251076281561773",
            "extra": "mean: 62.14969306666944 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 19.2429967366397,
            "unit": "iter/sec",
            "range": "stddev: 0.0029592084077886354",
            "extra": "mean: 51.96695783333717 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.665142188062422,
            "unit": "iter/sec",
            "range": "stddev: 0.0031678349010940145",
            "extra": "mean: 60.00548862501276 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 16.71935969676008,
            "unit": "iter/sec",
            "range": "stddev: 0.0035742263802238487",
            "extra": "mean: 59.810902937496024 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19f2bf1adef5ef7352f43b2caa43d0a41a289133",
          "message": "Merge pull request #218 from stac-utils/patch/do-not-init-useless-settings\n\nPatch/do not init useless settings",
          "timestamp": "2025-03-04T18:06:19+01:00",
          "tree_id": "3e90c16f8d9edcb97b2ff2362daf38e30af98c02",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/19f2bf1adef5ef7352f43b2caa43d0a41a289133"
        },
        "date": 1741108338424,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.794526084668165,
            "unit": "iter/sec",
            "range": "stddev: 0.02879354848165339",
            "extra": "mean: 263.5375216 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.891098219224826,
            "unit": "iter/sec",
            "range": "stddev: 0.003101226568723661",
            "extra": "mean: 112.47204511111401 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.085429340195004,
            "unit": "iter/sec",
            "range": "stddev: 0.004491106899604093",
            "extra": "mean: 90.20850427272751 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.17326972126195,
            "unit": "iter/sec",
            "range": "stddev: 0.007376421044595872",
            "extra": "mean: 61.83041631250141 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 19.73647005548914,
            "unit": "iter/sec",
            "range": "stddev: 0.002932937279066525",
            "extra": "mean: 50.66762177777977 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.252257639599875,
            "unit": "iter/sec",
            "range": "stddev: 0.001213080661904608",
            "extra": "mean: 57.96342837500035 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.0853499661334,
            "unit": "iter/sec",
            "range": "stddev: 0.003910019167409532",
            "extra": "mean: 58.529676124996044 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d821d88aea725f191130a2653d4ef6d2bbcf9c4",
          "message": "Merge pull request #221 from stac-utils/patch/landing-page-proxy-links\n\nfix links when app is behind proxy",
          "timestamp": "2025-04-03T23:11:34+02:00",
          "tree_id": "025db59ff5d45860c40cd502e103e73837766db7",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/5d821d88aea725f191130a2653d4ef6d2bbcf9c4"
        },
        "date": 1743715047214,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.9706087661442386,
            "unit": "iter/sec",
            "range": "stddev: 0.006530871887421856",
            "extra": "mean: 251.85054959999886 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.08718863066162,
            "unit": "iter/sec",
            "range": "stddev: 0.003726968005081493",
            "extra": "mean: 110.04503600000565 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.608521910911913,
            "unit": "iter/sec",
            "range": "stddev: 0.004199374879245329",
            "extra": "mean: 86.14361136364903 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.286602851674953,
            "unit": "iter/sec",
            "range": "stddev: 0.0034199497971719303",
            "extra": "mean: 57.84826599999704 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.606930344723914,
            "unit": "iter/sec",
            "range": "stddev: 0.002207288526189913",
            "extra": "mean: 48.52736352632136 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.446228698872968,
            "unit": "iter/sec",
            "range": "stddev: 0.005036696618779298",
            "extra": "mean: 57.318978058828286 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.72242458080641,
            "unit": "iter/sec",
            "range": "stddev: 0.002076141160115306",
            "extra": "mean: 56.425687999993606 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "4e781342aea1f3a7b201819c96ab0127dd831182",
          "message": "Bump version: 1.7.1 → 1.7.2",
          "timestamp": "2025-04-03T23:11:58+02:00",
          "tree_id": "538e4d0e52f9596978ab3139e8dfe7c760ddd638",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/4e781342aea1f3a7b201819c96ab0127dd831182"
        },
        "date": 1743715107267,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.020128574727083,
            "unit": "iter/sec",
            "range": "stddev: 0.004519423405224957",
            "extra": "mean: 248.74826299999313 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.793479179490896,
            "unit": "iter/sec",
            "range": "stddev: 0.005692974968738951",
            "extra": "mean: 113.72063088888733 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.198841055966898,
            "unit": "iter/sec",
            "range": "stddev: 0.004434263883939756",
            "extra": "mean: 89.2949542727179 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.52915098092289,
            "unit": "iter/sec",
            "range": "stddev: 0.004117914049249554",
            "extra": "mean: 60.499175133323504 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 19.23117588560339,
            "unit": "iter/sec",
            "range": "stddev: 0.004704800503962692",
            "extra": "mean: 51.998900428580036 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.788658920928828,
            "unit": "iter/sec",
            "range": "stddev: 0.0038763936600337404",
            "extra": "mean: 59.564019062499085 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.018611698408794,
            "unit": "iter/sec",
            "range": "stddev: 0.0041395637449007806",
            "extra": "mean: 58.75919950000963 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cf59ddd6ffc901ca8aab0c42da774a7642c13e5b",
          "message": "Merge pull request #223 from stac-utils/feature/new-titiler-version-0.22.0\n\nupdate for new titiler version",
          "timestamp": "2025-05-07T14:41:29+02:00",
          "tree_id": "867acdc66033a9b2421acc0f15d1dceb85cfcde0",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/cf59ddd6ffc901ca8aab0c42da774a7642c13e5b"
        },
        "date": 1746622414780,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 3.9989201667888845,
            "unit": "iter/sec",
            "range": "stddev: 0.0042665153213347585",
            "extra": "mean: 250.06750779998583 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.77596466091851,
            "unit": "iter/sec",
            "range": "stddev: 0.002692784714920636",
            "extra": "mean: 113.94758737500865 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.308365872630908,
            "unit": "iter/sec",
            "range": "stddev: 0.0040979709721589664",
            "extra": "mean: 88.43010663638427 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.79410447748782,
            "unit": "iter/sec",
            "range": "stddev: 0.004395335466821683",
            "extra": "mean: 59.544705187494884 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 19.34881134272916,
            "unit": "iter/sec",
            "range": "stddev: 0.004425450676029699",
            "extra": "mean: 51.68276140000595 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.240630234684623,
            "unit": "iter/sec",
            "range": "stddev: 0.0034298237971861073",
            "extra": "mean: 58.00252000000583 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.108597036754443,
            "unit": "iter/sec",
            "range": "stddev: 0.003965782979852611",
            "extra": "mean: 58.45014631250578 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1af433edd62df25678c78f7d19d25e8fbbbe2ca6",
          "message": "Merge pull request #224 from stac-utils/feature/more-collection-parameters\n\nadd query and sortby",
          "timestamp": "2025-05-12T21:31:43+02:00",
          "tree_id": "6b7404f9915ebcb83abc6bdb1c36265ac7c7aab2",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/1af433edd62df25678c78f7d19d25e8fbbbe2ca6"
        },
        "date": 1747078646023,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.101743326476301,
            "unit": "iter/sec",
            "range": "stddev: 0.0038821615680505748",
            "extra": "mean: 243.79877539998915 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.169381930364429,
            "unit": "iter/sec",
            "range": "stddev: 0.0038806753361125663",
            "extra": "mean: 109.05860477776565 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.572495288124616,
            "unit": "iter/sec",
            "range": "stddev: 0.005111205166035833",
            "extra": "mean: 86.41178718181663 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.389343575847427,
            "unit": "iter/sec",
            "range": "stddev: 0.0037424951139356385",
            "extra": "mean: 57.50648353333645 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 21.176788975025413,
            "unit": "iter/sec",
            "range": "stddev: 0.002731901350946487",
            "extra": "mean: 47.221512250008146 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 18.708254712236386,
            "unit": "iter/sec",
            "range": "stddev: 0.0028305117039632037",
            "extra": "mean: 53.452340444452936 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.441840344117118,
            "unit": "iter/sec",
            "range": "stddev: 0.004119852145381482",
            "extra": "mean: 54.22452322221716 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "d7632c02959407bc1b512977978015740e5c843b",
          "message": "Bump version: 1.7.2 → 1.8.0",
          "timestamp": "2025-05-12T21:44:31+02:00",
          "tree_id": "00048d125fd3904af11538e4060f8706bc605140",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/d7632c02959407bc1b512977978015740e5c843b"
        },
        "date": 1747079385767,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.073107499415612,
            "unit": "iter/sec",
            "range": "stddev: 0.004234938069388153",
            "extra": "mean: 245.5127933999961 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.161460731923315,
            "unit": "iter/sec",
            "range": "stddev: 0.0030613718210892138",
            "extra": "mean: 109.15289922222529 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.713813921108885,
            "unit": "iter/sec",
            "range": "stddev: 0.003534650703206332",
            "extra": "mean: 85.36929190909798 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.659922889205284,
            "unit": "iter/sec",
            "range": "stddev: 0.0035073990738586514",
            "extra": "mean: 56.62538881249901 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 21.15390654525152,
            "unit": "iter/sec",
            "range": "stddev: 0.001969790601041623",
            "extra": "mean: 47.272592315790156 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.789295041769353,
            "unit": "iter/sec",
            "range": "stddev: 0.003937081738019926",
            "extra": "mean: 56.21358224999895 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.476860705112458,
            "unit": "iter/sec",
            "range": "stddev: 0.0024357052882009165",
            "extra": "mean: 54.121748058819584 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10a221ff138511aed82f442713036d11b0d6b8c3",
          "message": "Merge pull request #227 from stac-utils/dependabot/github_actions/all-a331d3ec2d\n\nBump actions/checkout from 4 to 5 in the all group",
          "timestamp": "2025-08-27T09:44:40+02:00",
          "tree_id": "ae8d030bc250e3a70d49bf1f79aa0c64391b3128",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/10a221ff138511aed82f442713036d11b0d6b8c3"
        },
        "date": 1756281000928,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.105352889413963,
            "unit": "iter/sec",
            "range": "stddev: 0.0045608974930851105",
            "extra": "mean: 243.58441939999693 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.302296871670848,
            "unit": "iter/sec",
            "range": "stddev: 0.004263876629439692",
            "extra": "mean: 107.50033177777772 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.884633734393605,
            "unit": "iter/sec",
            "range": "stddev: 0.01592388706837928",
            "extra": "mean: 91.87263663637748 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.45526287981371,
            "unit": "iter/sec",
            "range": "stddev: 0.003291033650336563",
            "extra": "mean: 57.289311933334375 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.384668938110778,
            "unit": "iter/sec",
            "range": "stddev: 0.002445673227436763",
            "extra": "mean: 49.05647489473913 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.81884346175809,
            "unit": "iter/sec",
            "range": "stddev: 0.004493505459602021",
            "extra": "mean: 56.12036505882944 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.930478646648663,
            "unit": "iter/sec",
            "range": "stddev: 0.004182001370613977",
            "extra": "mean: 55.77095958823761 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "65da91188bdd213c00e91281df6740c0d7ee625d",
          "message": "Merge pull request #228 from stac-utils/dependabot/github_actions/all-1cc54e3a68\n\nBump actions/setup-python from 5 to 6 in the all group",
          "timestamp": "2025-09-08T15:54:41+02:00",
          "tree_id": "8d11566fddaf8aa0953d6fa06aecb84662316919",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/65da91188bdd213c00e91281df6740c0d7ee625d"
        },
        "date": 1757340130811,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.080665691856703,
            "unit": "iter/sec",
            "range": "stddev: 0.004681116196920656",
            "extra": "mean: 245.05805559999203 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.950800217004984,
            "unit": "iter/sec",
            "range": "stddev: 0.002967020003468026",
            "extra": "mean: 111.72185455554819 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 10.49828921501421,
            "unit": "iter/sec",
            "range": "stddev: 0.019377132500594245",
            "extra": "mean: 95.25361509090854 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.920526989897166,
            "unit": "iter/sec",
            "range": "stddev: 0.005806761514476007",
            "extra": "mean: 59.09981412500187 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.20522665655298,
            "unit": "iter/sec",
            "range": "stddev: 0.0026885259020957854",
            "extra": "mean: 49.4921446315812 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.037541956426438,
            "unit": "iter/sec",
            "range": "stddev: 0.005267082398301438",
            "extra": "mean: 58.693912687493466 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.66147391075372,
            "unit": "iter/sec",
            "range": "stddev: 0.000632041090574701",
            "extra": "mean: 56.62041599999872 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "415726b8dcfac268a3a31b4291761b132b8c4da0",
          "message": "Merge pull request #226 from stac-utils/feat/telemetry\n\n[WIP] feat: add additional logging and telemetry option in application",
          "timestamp": "2025-09-08T15:54:26+02:00",
          "tree_id": "998a9da8fe4b632521b96821cec99778548e9628",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/415726b8dcfac268a3a31b4291761b132b8c4da0"
        },
        "date": 1757340141988,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.123957903571381,
            "unit": "iter/sec",
            "range": "stddev: 0.0026986688516918073",
            "extra": "mean: 242.4855014000002 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.40518065649719,
            "unit": "iter/sec",
            "range": "stddev: 0.0030100563501798327",
            "extra": "mean: 106.324379777776 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.037142478834848,
            "unit": "iter/sec",
            "range": "stddev: 0.017742309260094204",
            "extra": "mean: 90.60316127273248 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.311357507004736,
            "unit": "iter/sec",
            "range": "stddev: 0.004406392500809972",
            "extra": "mean: 57.76554493749941 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.794632015029396,
            "unit": "iter/sec",
            "range": "stddev: 0.003100796443399585",
            "extra": "mean: 48.089333789472505 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.961437244327946,
            "unit": "iter/sec",
            "range": "stddev: 0.004545656657379825",
            "extra": "mean: 55.67483194117946 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.224690841170226,
            "unit": "iter/sec",
            "range": "stddev: 0.0016035070721165587",
            "extra": "mean: 54.870615294113215 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba6b8a34be47c8fe2931927cfc46186b9c457368",
          "message": "Merge pull request #232 from stac-utils/update/titiler-0.24.0\n\nupdate for titiler 0.24",
          "timestamp": "2025-09-23T17:18:53-06:00",
          "tree_id": "320adf29230b59fed3b11d4e44aa8d2c6d261434",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/ba6b8a34be47c8fe2931927cfc46186b9c457368"
        },
        "date": 1758669967126,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.014555158335567,
            "unit": "iter/sec",
            "range": "stddev: 0.002616119283842601",
            "extra": "mean: 249.09360079999487 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 8.87599071339616,
            "unit": "iter/sec",
            "range": "stddev: 0.006074041215501652",
            "extra": "mean: 112.66347975001167 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.160694605025624,
            "unit": "iter/sec",
            "range": "stddev: 0.003943915844259321",
            "extra": "mean: 89.6001579999961 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.614915842148772,
            "unit": "iter/sec",
            "range": "stddev: 0.004726700098900807",
            "extra": "mean: 60.18688325000099 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 19.61559988905323,
            "unit": "iter/sec",
            "range": "stddev: 0.0025595561335123554",
            "extra": "mean: 50.97983266665551 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.955152690717604,
            "unit": "iter/sec",
            "range": "stddev: 0.006007822813784351",
            "extra": "mean: 58.97912087500501 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.450412860463043,
            "unit": "iter/sec",
            "range": "stddev: 0.003083211289250466",
            "extra": "mean: 57.30523443750002 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "ac8a8444c428d5abd71f9a10efbb831187ba525c",
          "message": "Bump version: 1.8.0 → 1.9.0",
          "timestamp": "2025-09-23T17:21:57-06:00",
          "tree_id": "88d3616e55cb1d2fdfd3ef63cd673fdd57bb46f8",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/ac8a8444c428d5abd71f9a10efbb831187ba525c"
        },
        "date": 1758670245535,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.128847070909263,
            "unit": "iter/sec",
            "range": "stddev: 0.007693718563306635",
            "extra": "mean: 242.19836259999283 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.198768319672515,
            "unit": "iter/sec",
            "range": "stddev: 0.0037251301249116324",
            "extra": "mean: 108.71020611111565 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.795189180043948,
            "unit": "iter/sec",
            "range": "stddev: 0.004480511595758071",
            "extra": "mean: 84.78032736362385 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.60841706697532,
            "unit": "iter/sec",
            "range": "stddev: 0.004241254630103141",
            "extra": "mean: 56.79102194117751 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.86917499724665,
            "unit": "iter/sec",
            "range": "stddev: 0.00039560553916959026",
            "extra": "mean: 47.917562631581454 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.77084256824532,
            "unit": "iter/sec",
            "range": "stddev: 0.0046504503490380576",
            "extra": "mean: 56.27195200000803 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.37197875281562,
            "unit": "iter/sec",
            "range": "stddev: 0.0005540502270058069",
            "extra": "mean: 54.43071829411645 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "83c250d18c8546003c786089b4cf1110dfce1a09",
          "message": "restric to python >=3.10",
          "timestamp": "2025-09-23T17:29:41-06:00",
          "tree_id": "96ba0d3d9e1665f69aa9cfe790df4b9784f6dcd3",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/83c250d18c8546003c786089b4cf1110dfce1a09"
        },
        "date": 1758670646016,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.285203560462167,
            "unit": "iter/sec",
            "range": "stddev: 0.0038165814060630255",
            "extra": "mean: 233.36114279998128 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.49643186345118,
            "unit": "iter/sec",
            "range": "stddev: 0.002563349653528931",
            "extra": "mean: 105.30270888887117 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 12.000113416343792,
            "unit": "iter/sec",
            "range": "stddev: 0.0037718903350512983",
            "extra": "mean: 83.33254572727871 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.691196805074295,
            "unit": "iter/sec",
            "range": "stddev: 0.005311219089318057",
            "extra": "mean: 56.52528831249981 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 21.523861661366002,
            "unit": "iter/sec",
            "range": "stddev: 0.00233396926431466",
            "extra": "mean: 46.46006445000239 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 18.410663158065415,
            "unit": "iter/sec",
            "range": "stddev: 0.004303538664733102",
            "extra": "mean: 54.31634870588115 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 19.076513849506096,
            "unit": "iter/sec",
            "range": "stddev: 0.00030451469666176076",
            "extra": "mean: 52.42047933332906 msec\nrounds: 18"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "b74079ea917cc91a175f846c61987be3706aa7ad",
          "message": "Bump version: 1.8.0 → 1.9.0",
          "timestamp": "2025-09-23T17:36:33-06:00",
          "tree_id": "471716b798543fde2ee31fae5c2acf487a6d0257",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/b74079ea917cc91a175f846c61987be3706aa7ad"
        },
        "date": 1758671128845,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.098494350639077,
            "unit": "iter/sec",
            "range": "stddev: 0.005505975287645602",
            "extra": "mean: 243.99204059999988 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.036705833959047,
            "unit": "iter/sec",
            "range": "stddev: 0.004484611216926512",
            "extra": "mean: 110.65979333332938 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.503188086095118,
            "unit": "iter/sec",
            "range": "stddev: 0.004525570238826323",
            "extra": "mean: 86.93242190908666 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 16.65122917333869,
            "unit": "iter/sec",
            "range": "stddev: 0.005561596810699052",
            "extra": "mean: 60.05562650000407 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 19.46564873608633,
            "unit": "iter/sec",
            "range": "stddev: 0.0033938677018360364",
            "extra": "mean: 51.37254933333679 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 16.976752984102053,
            "unit": "iter/sec",
            "range": "stddev: 0.005646503186750752",
            "extra": "mean: 58.904079062495285 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 17.206253966591255,
            "unit": "iter/sec",
            "range": "stddev: 0.0035639390086628724",
            "extra": "mean: 58.118402875004804 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c3bf25226df69251401d7158d6ad42767824963",
          "message": "Merge pull request #235 from stac-utils/feature/add-filter-collections-params\n\nadd filter extension to collections endpoints",
          "timestamp": "2025-10-08T10:32:28+02:00",
          "tree_id": "ab0c57a2efc86e8366aacd1d67280ffbc520bd83",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/6c3bf25226df69251401d7158d6ad42767824963"
        },
        "date": 1759912915034,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.24127402741565,
            "unit": "iter/sec",
            "range": "stddev: 0.002324885522778878",
            "extra": "mean: 235.77821039998526 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 9.44086908125824,
            "unit": "iter/sec",
            "range": "stddev: 0.004179161638401889",
            "extra": "mean: 105.92245177778953 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 11.238878657027287,
            "unit": "iter/sec",
            "range": "stddev: 0.015376837756292748",
            "extra": "mean: 88.97684818180096 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 17.50675290897861,
            "unit": "iter/sec",
            "range": "stddev: 0.003977937269698792",
            "extra": "mean: 57.12081533332972 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 20.409696732850215,
            "unit": "iter/sec",
            "range": "stddev: 0.0028658270977886926",
            "extra": "mean: 48.996318421060145 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 17.867456771490378,
            "unit": "iter/sec",
            "range": "stddev: 0.004863143067917169",
            "extra": "mean: 55.967674235295604 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 18.34442148580697,
            "unit": "iter/sec",
            "range": "stddev: 0.0007387244265980597",
            "extra": "mean: 54.512484941195744 msec\nrounds: 17"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df8d63b58db4741d57eb4521cba914a199301175",
          "message": "Merge pull request #238 from stac-utils/feature/switch-to-uv\n\nswitch to UV",
          "timestamp": "2025-11-12T17:09:08+01:00",
          "tree_id": "08d7d6e01ad8d67a67d44394ec11df3dcf69b763",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/df8d63b58db4741d57eb4521cba914a199301175"
        },
        "date": 1762964054131,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.5561225739195725,
            "unit": "iter/sec",
            "range": "stddev: 0.004265650045628908",
            "extra": "mean: 219.4848764000028 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 10.49846041232953,
            "unit": "iter/sec",
            "range": "stddev: 0.01364030439932804",
            "extra": "mean: 95.25206179999373 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 13.556308694477636,
            "unit": "iter/sec",
            "range": "stddev: 0.003252423763217929",
            "extra": "mean: 73.7663933846066 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 24.89564419268634,
            "unit": "iter/sec",
            "range": "stddev: 0.006674600174687063",
            "extra": "mean: 40.16766918181505 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 31.223280208169456,
            "unit": "iter/sec",
            "range": "stddev: 0.006849290767505427",
            "extra": "mean: 32.027384481479096 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 26.71121387940037,
            "unit": "iter/sec",
            "range": "stddev: 0.00020407827052435916",
            "extra": "mean: 37.43745995651654 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 26.53501181980388,
            "unit": "iter/sec",
            "range": "stddev: 0.0017441314449733118",
            "extra": "mean: 37.68605820833552 msec\nrounds: 24"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d4710df6fe5e4b22c1d01582f3617facc5c677ba",
          "message": "Merge pull request #243 from stac-utils/feature/next-titiler-version\n\nprepare for next titiler release",
          "timestamp": "2025-12-18T14:45:35+01:00",
          "tree_id": "252615cbb9a975f5716b1cf2d4468af4209a192d",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/d4710df6fe5e4b22c1d01582f3617facc5c677ba"
        },
        "date": 1766065850959,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.998017734313061,
            "unit": "iter/sec",
            "range": "stddev: 0.0024987788332973583",
            "extra": "mean: 166.7217477999884 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.96788564658028,
            "unit": "iter/sec",
            "range": "stddev: 0.0013451105484024238",
            "extra": "mean: 77.1135732727337 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.8286185413642,
            "unit": "iter/sec",
            "range": "stddev: 0.0020336507721563568",
            "extra": "mean: 59.42258406666193 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.7670930068219,
            "unit": "iter/sec",
            "range": "stddev: 0.0011819526490839125",
            "extra": "mean: 36.01385279165944 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 35.8884815832617,
            "unit": "iter/sec",
            "range": "stddev: 0.0016722081161520427",
            "extra": "mean: 27.86409332141813 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 31.68049569585167,
            "unit": "iter/sec",
            "range": "stddev: 0.0005079871481434844",
            "extra": "mean: 31.565162666660637 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 31.38225681652342,
            "unit": "iter/sec",
            "range": "stddev: 0.0004220083161325381",
            "extra": "mean: 31.86513977775744 msec\nrounds: 27"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "25388f9f836f70d0edd309b7f6805c04f4796e7d",
          "message": "update/fix type hints",
          "timestamp": "2025-12-18T15:24:04+01:00",
          "tree_id": "2ffe363036611ca079ab2dddf4d359bc5a95c0bc",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/25388f9f836f70d0edd309b7f6805c04f4796e7d"
        },
        "date": 1766068113400,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.972071512020852,
            "unit": "iter/sec",
            "range": "stddev: 0.001149313252318025",
            "extra": "mean: 167.44608600000106 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.20757238482125,
            "unit": "iter/sec",
            "range": "stddev: 0.004664531845680573",
            "extra": "mean: 81.91636866666367 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.420821678080596,
            "unit": "iter/sec",
            "range": "stddev: 0.0016162440295568131",
            "extra": "mean: 60.89829239999934 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.918042452399163,
            "unit": "iter/sec",
            "range": "stddev: 0.0009799158436876727",
            "extra": "mean: 37.14980395652328 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 34.897733209675145,
            "unit": "iter/sec",
            "range": "stddev: 0.0006765297728866967",
            "extra": "mean: 28.65515631034617 msec\nrounds: 29"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 31.395145097318093,
            "unit": "iter/sec",
            "range": "stddev: 0.00048022123414555827",
            "extra": "mean: 31.852058555557505 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 31.16060789375106,
            "unit": "iter/sec",
            "range": "stddev: 0.0006511167035929854",
            "extra": "mean: 32.09180011538028 msec\nrounds: 26"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "9c2dce4f6e7eb0b1ae2950e9149f9ad8893d1343",
          "message": "update docs and docker",
          "timestamp": "2025-12-18T18:23:59+01:00",
          "tree_id": "ab4110fc4e03fe8ac10e862f773410b818ca7a64",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/9c2dce4f6e7eb0b1ae2950e9149f9ad8893d1343"
        },
        "date": 1766078929574,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 6.004475330008343,
            "unit": "iter/sec",
            "range": "stddev: 0.002347125497991941",
            "extra": "mean: 166.54244460000314 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.756763348899748,
            "unit": "iter/sec",
            "range": "stddev: 0.0024775447145500094",
            "extra": "mean: 78.38979000000408 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.907919438052378,
            "unit": "iter/sec",
            "range": "stddev: 0.0016424021535976312",
            "extra": "mean: 59.14388246666438 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.685668807356127,
            "unit": "iter/sec",
            "range": "stddev: 0.001380008951636953",
            "extra": "mean: 36.11977037499988 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 37.07950827202866,
            "unit": "iter/sec",
            "range": "stddev: 0.00017640769651687354",
            "extra": "mean: 26.96907393333371 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 32.311978168475925,
            "unit": "iter/sec",
            "range": "stddev: 0.0004218805067972361",
            "extra": "mean: 30.948275428572053 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 32.15715658818178,
            "unit": "iter/sec",
            "range": "stddev: 0.00027903731751873856",
            "extra": "mean: 31.097276814813736 msec\nrounds: 27"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "98d44d6fff8141e097f302b7d04724256826871c",
          "message": "update docker ci",
          "timestamp": "2025-12-18T18:26:45+01:00",
          "tree_id": "1743f428d6d4485f2368af47ade642d32e5509e4",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/98d44d6fff8141e097f302b7d04724256826871c"
        },
        "date": 1766079116383,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 6.026038447048512,
            "unit": "iter/sec",
            "range": "stddev: 0.0015073514714168828",
            "extra": "mean: 165.94650179999917 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 13.05717196997329,
            "unit": "iter/sec",
            "range": "stddev: 0.0010249465439280921",
            "extra": "mean: 76.58626249999874 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.8729996805772,
            "unit": "iter/sec",
            "range": "stddev: 0.001982461779355955",
            "extra": "mean: 59.26628453333744 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 28.43419855609997,
            "unit": "iter/sec",
            "range": "stddev: 0.0010764367585947678",
            "extra": "mean: 35.16891809090468 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 37.11796593388209,
            "unit": "iter/sec",
            "range": "stddev: 0.00023469809986459482",
            "extra": "mean: 26.94113146666742 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 32.54970813856922,
            "unit": "iter/sec",
            "range": "stddev: 0.00023452996269471255",
            "extra": "mean: 30.722241678568757 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 32.09864725565408,
            "unit": "iter/sec",
            "range": "stddev: 0.00045404302355155334",
            "extra": "mean: 31.153960851850325 msec\nrounds: 27"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e832dab6cf8f2357cb2404fab47f4ed7ac00c4c4",
          "message": "Merge pull request #239 from stac-utils/dependabot/github_actions/all-76468cb07f\n\nBump actions/checkout from 5 to 6 in the all group",
          "timestamp": "2025-12-18T18:49:28+01:00",
          "tree_id": "1c6f0b2978295f4c9664d1b2eaaac5e2907d7ed7",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/e832dab6cf8f2357cb2404fab47f4ed7ac00c4c4"
        },
        "date": 1766080451162,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.421746279068818,
            "unit": "iter/sec",
            "range": "stddev: 0.01185630513423422",
            "extra": "mean: 184.44241919999058 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 13.06053324463746,
            "unit": "iter/sec",
            "range": "stddev: 0.0016805240689017158",
            "extra": "mean: 76.56655216666526 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.184936531968393,
            "unit": "iter/sec",
            "range": "stddev: 0.0011463922556452428",
            "extra": "mean: 58.190497133332045 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 28.180731579775106,
            "unit": "iter/sec",
            "range": "stddev: 0.0009564018943546331",
            "extra": "mean: 35.48523916666824 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 36.82727079455658,
            "unit": "iter/sec",
            "range": "stddev: 0.0007601090913862465",
            "extra": "mean: 27.153790612901172 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 32.65190753644409,
            "unit": "iter/sec",
            "range": "stddev: 0.00020310292476981084",
            "extra": "mean: 30.62608207143366 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 32.21613131448388,
            "unit": "iter/sec",
            "range": "stddev: 0.00018403230962616045",
            "extra": "mean: 31.040350259263295 msec\nrounds: 27"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "8deca8d4a8262bf9e44480a3a7eb843fb7df3a85",
          "message": "more type fix",
          "timestamp": "2025-12-18T20:30:47+01:00",
          "tree_id": "4db330ad3d3702be45ddcdeec3687616891f55bc",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/8deca8d4a8262bf9e44480a3a7eb843fb7df3a85"
        },
        "date": 1766086526844,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.621810421585481,
            "unit": "iter/sec",
            "range": "stddev: 0.0034712977050783142",
            "extra": "mean: 177.87864140000238 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.922541006943442,
            "unit": "iter/sec",
            "range": "stddev: 0.0012942010889946136",
            "extra": "mean: 83.87473772726976 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.653551886465262,
            "unit": "iter/sec",
            "range": "stddev: 0.00140855874416688",
            "extra": "mean: 63.88326478571571 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 25.271909578789188,
            "unit": "iter/sec",
            "range": "stddev: 0.0009509075953287869",
            "extra": "mean: 39.5696255909092 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 32.11020202306223,
            "unit": "iter/sec",
            "range": "stddev: 0.0004190192613822721",
            "extra": "mean: 31.142750185183473 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 28.727208870972557,
            "unit": "iter/sec",
            "range": "stddev: 0.00026939465865183864",
            "extra": "mean: 34.81020395999735 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 28.53606286664816,
            "unit": "iter/sec",
            "range": "stddev: 0.0009361823429088344",
            "extra": "mean: 35.04337667999607 msec\nrounds: 25"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "181524fb30ae8f29207e2831034d5df6dbe3d8a8",
          "message": "one more",
          "timestamp": "2025-12-18T20:31:24+01:00",
          "tree_id": "aedcef83eb2191e225767214107535f5a19c06ab",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/181524fb30ae8f29207e2831034d5df6dbe3d8a8"
        },
        "date": 1766086604810,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.90898175354541,
            "unit": "iter/sec",
            "range": "stddev: 0.0034976272056932984",
            "extra": "mean: 169.2338953999979 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.484029096458539,
            "unit": "iter/sec",
            "range": "stddev: 0.0023952680421669105",
            "extra": "mean: 80.10234454545443 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.376416107867747,
            "unit": "iter/sec",
            "range": "stddev: 0.0018261137677677718",
            "extra": "mean: 61.06342153333344 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.215645543448414,
            "unit": "iter/sec",
            "range": "stddev: 0.001251284570025374",
            "extra": "mean: 38.145160238097255 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 33.542003166333515,
            "unit": "iter/sec",
            "range": "stddev: 0.0008205077247672352",
            "extra": "mean: 29.813365499998262 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 29.04830969193101,
            "unit": "iter/sec",
            "range": "stddev: 0.0008786894801615343",
            "extra": "mean: 34.42541099999971 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 28.683324383392907,
            "unit": "iter/sec",
            "range": "stddev: 0.00036543883318170597",
            "extra": "mean: 34.8634623599969 msec\nrounds: 25"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f721e459e5b279137968cfd477a42192069067d8",
          "message": "Merge pull request #246 from stac-utils/feature/rename-pg-env\n\nrename PostgresSettings attributes",
          "timestamp": "2025-12-18T20:57:03+01:00",
          "tree_id": "022e682927ca01c53b423c80060d39a94729d16a",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/f721e459e5b279137968cfd477a42192069067d8"
        },
        "date": 1766088107473,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.390975936697567,
            "unit": "iter/sec",
            "range": "stddev: 0.01347122599155795",
            "extra": "mean: 185.49517039999728 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.109313063185269,
            "unit": "iter/sec",
            "range": "stddev: 0.0017241545610801453",
            "extra": "mean: 82.58106754545804 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.140295251128357,
            "unit": "iter/sec",
            "range": "stddev: 0.001553527478328822",
            "extra": "mean: 61.95673526666686 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.536132247804844,
            "unit": "iter/sec",
            "range": "stddev: 0.000708498065356982",
            "extra": "mean: 37.68446699999859 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 34.66033983601551,
            "unit": "iter/sec",
            "range": "stddev: 0.00027710689380515174",
            "extra": "mean: 28.85141936666476 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 30.894326703830327,
            "unit": "iter/sec",
            "range": "stddev: 0.00035777687887598894",
            "extra": "mean: 32.36840244445328 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 30.6442683084389,
            "unit": "iter/sec",
            "range": "stddev: 0.0005245011943627131",
            "extra": "mean: 32.63252983999678 msec\nrounds: 25"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6a3bcffbdbc294c4ee2db4af32a58a52b093dd0a",
          "message": "Merge pull request #247 from stac-utils/update/titiler-1.0.1\n\nUpdate/titiler 1.0.1",
          "timestamp": "2025-12-19T09:33:36+01:00",
          "tree_id": "9e861b8f3e9b2574e346aad3cce60a1866e37f48",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/6a3bcffbdbc294c4ee2db4af32a58a52b093dd0a"
        },
        "date": 1766133519101,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.785664214096564,
            "unit": "iter/sec",
            "range": "stddev: 0.0030533869656403172",
            "extra": "mean: 172.84100200000125 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.363756433898793,
            "unit": "iter/sec",
            "range": "stddev: 0.0024624485822737326",
            "extra": "mean: 80.88156745454906 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.267727932748777,
            "unit": "iter/sec",
            "range": "stddev: 0.0016314213568512925",
            "extra": "mean: 61.47139933333202 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.872316940818017,
            "unit": "iter/sec",
            "range": "stddev: 0.0008008832456382857",
            "extra": "mean: 37.213017478259886 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 34.453804683815356,
            "unit": "iter/sec",
            "range": "stddev: 0.00032048958515916947",
            "extra": "mean: 29.02437072413512 msec\nrounds: 29"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 29.84956996941221,
            "unit": "iter/sec",
            "range": "stddev: 0.0008703200019107841",
            "extra": "mean: 33.501320153849164 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 29.66447923130222,
            "unit": "iter/sec",
            "range": "stddev: 0.00033547930122924057",
            "extra": "mean: 33.71035076000226 msec\nrounds: 25"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "d94617c584b212d322fb879d3f2a2abee6645df4",
          "message": "update ci",
          "timestamp": "2025-12-19T17:46:08+01:00",
          "tree_id": "017c3f7977a7bd90bd8f9735f8f9de0c9e0a9732",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/d94617c584b212d322fb879d3f2a2abee6645df4"
        },
        "date": 1766163126593,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.737537916175289,
            "unit": "iter/sec",
            "range": "stddev: 0.00519621878268566",
            "extra": "mean: 174.29078719999325 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.407539299132784,
            "unit": "iter/sec",
            "range": "stddev: 0.0014768923723612307",
            "extra": "mean: 80.59615818181567 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.213897328409264,
            "unit": "iter/sec",
            "range": "stddev: 0.0017142789691855043",
            "extra": "mean: 61.67548614285628 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 25.699771694795132,
            "unit": "iter/sec",
            "range": "stddev: 0.0013224724123345616",
            "extra": "mean: 38.91085149999702 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 33.91442574178501,
            "unit": "iter/sec",
            "range": "stddev: 0.0007285697073203146",
            "extra": "mean: 29.485977666663782 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 29.029980658931976,
            "unit": "iter/sec",
            "range": "stddev: 0.0014173684817508658",
            "extra": "mean: 34.44714661538429 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 24.543345459024014,
            "unit": "iter/sec",
            "range": "stddev: 0.03347215621806853",
            "extra": "mean: 40.74424172000249 msec\nrounds: 25"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "174a430efc5b746c425219fbd13c341854e7590f",
          "message": "Merge pull request #248 from stac-utils/feature/new-wmts-render\n\nupdate titiler to 1.1",
          "timestamp": "2026-01-12T20:09:25+01:00",
          "tree_id": "ec07b6733a8c77e709d15e0e0f32ee088b66bbe7",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/174a430efc5b746c425219fbd13c341854e7590f"
        },
        "date": 1768245249387,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.791123458851668,
            "unit": "iter/sec",
            "range": "stddev: 0.002555585137167556",
            "extra": "mean: 172.6780662000067 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.366907954674375,
            "unit": "iter/sec",
            "range": "stddev: 0.004648042116677747",
            "extra": "mean: 87.97467209090696 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.211367374258327,
            "unit": "iter/sec",
            "range": "stddev: 0.0016337201030663575",
            "extra": "mean: 58.10113619999887 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.87877308614283,
            "unit": "iter/sec",
            "range": "stddev: 0.0009357322251716076",
            "extra": "mean: 35.86958424999883 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 37.83698177612825,
            "unit": "iter/sec",
            "range": "stddev: 0.0005657974880763885",
            "extra": "mean: 26.42916937499784 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 34.80504404722428,
            "unit": "iter/sec",
            "range": "stddev: 0.0005240914003272286",
            "extra": "mean: 28.73146773333133 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 35.063935591472074,
            "unit": "iter/sec",
            "range": "stddev: 0.0010274045313009247",
            "extra": "mean: 28.519331419351875 msec\nrounds: 31"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "a712444c6573ee1b413652f83726fb218ee97bbd",
          "message": "Bump version: 1.9.0 → 2.0.0",
          "timestamp": "2026-01-13T10:49:35+01:00",
          "tree_id": "6f00535c9aa1f3a91ca867ad2714442b46aed56b",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/a712444c6573ee1b413652f83726fb218ee97bbd"
        },
        "date": 1768298078717,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.98814339942075,
            "unit": "iter/sec",
            "range": "stddev: 0.0019966346165493057",
            "extra": "mean: 166.9966688000045 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.954540916039543,
            "unit": "iter/sec",
            "range": "stddev: 0.0011131002611068528",
            "extra": "mean: 77.19300950000161 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.890725119265678,
            "unit": "iter/sec",
            "range": "stddev: 0.0020114948029785916",
            "extra": "mean: 62.929790333331916 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 28.43916087809789,
            "unit": "iter/sec",
            "range": "stddev: 0.0009183946667898438",
            "extra": "mean: 35.16278150000337 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 37.78918350959447,
            "unit": "iter/sec",
            "range": "stddev: 0.0007466274125253466",
            "extra": "mean: 26.46259874194173 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 34.26727292619042,
            "unit": "iter/sec",
            "range": "stddev: 0.0005612573438881013",
            "extra": "mean: 29.18236307143372 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 35.940277494599165,
            "unit": "iter/sec",
            "range": "stddev: 0.00020264303968712773",
            "extra": "mean: 27.82393653333012 msec\nrounds: 30"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "28757350848dda8b8862013092c0bf08178ebf65",
          "message": "Merge pull request #253 from sparkgeo/test-pgstac-versions\n\nDisable testing of pre-0.9 versions",
          "timestamp": "2026-02-05T15:07:16+01:00",
          "tree_id": "167b030675c787305c9c7df1cd10645c824ce315",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/28757350848dda8b8862013092c0bf08178ebf65"
        },
        "date": 1770300696924,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.917890134210547,
            "unit": "iter/sec",
            "range": "stddev: 0.014619183101561413",
            "extra": "mean: 203.33923139999683 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.695189018392892,
            "unit": "iter/sec",
            "range": "stddev: 0.0019108176117417566",
            "extra": "mean: 85.50524480000377 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.609150806236384,
            "unit": "iter/sec",
            "range": "stddev: 0.0017477545416238664",
            "extra": "mean: 64.06498421428962 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 25.417742596681506,
            "unit": "iter/sec",
            "range": "stddev: 0.001285839257884101",
            "extra": "mean: 39.34259685714805 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 34.566954376553674,
            "unit": "iter/sec",
            "range": "stddev: 0.0005057897634874363",
            "extra": "mean: 28.92936383999995 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 31.6745449237207,
            "unit": "iter/sec",
            "range": "stddev: 0.000848356610872835",
            "extra": "mean: 31.571092888886675 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 32.089778352928576,
            "unit": "iter/sec",
            "range": "stddev: 0.0005779664208407515",
            "extra": "mean: 31.16257111538254 msec\nrounds: 26"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "303cb4f1e15aee5e1189d141bdf5a4ff8d77abea",
          "message": "Merge pull request #255 from sparkgeo/254-input-validation-changes\n\n254 input validation changes",
          "timestamp": "2026-02-10T16:38:51+01:00",
          "tree_id": "0bf015279c0b0e504e5483d67a62792ba2e8f423",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/303cb4f1e15aee5e1189d141bdf5a4ff8d77abea"
        },
        "date": 1770738198044,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.736053203646547,
            "unit": "iter/sec",
            "range": "stddev: 0.0027357629971181455",
            "extra": "mean: 174.33590039999558 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.550982073493403,
            "unit": "iter/sec",
            "range": "stddev: 0.0018241645739952564",
            "extra": "mean: 79.67504010000255 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.06666821404478,
            "unit": "iter/sec",
            "range": "stddev: 0.001738885394449741",
            "extra": "mean: 58.59374468749934 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.5620206204884,
            "unit": "iter/sec",
            "range": "stddev: 0.0015132819693459579",
            "extra": "mean: 37.64773826087079 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 37.71544763928543,
            "unit": "iter/sec",
            "range": "stddev: 0.00033605449025660123",
            "extra": "mean: 26.514334645159373 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 34.67952973634297,
            "unit": "iter/sec",
            "range": "stddev: 0.0008344918716937181",
            "extra": "mean: 28.83545444827742 msec\nrounds: 29"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 34.079166387675905,
            "unit": "iter/sec",
            "range": "stddev: 0.001236244221049821",
            "extra": "mean: 29.343440758622297 msec\nrounds: 29"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2994b73f767286001053843bbb02ada73b5c0ee9",
          "message": "Merge pull request #258 from stac-utils/release/2.1.0\n\nupdate for 2.1.0",
          "timestamp": "2026-03-05T13:01:25+01:00",
          "tree_id": "14166ab457443496725550975d79891833c428a1",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/2994b73f767286001053843bbb02ada73b5c0ee9"
        },
        "date": 1772712391576,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.745984478504588,
            "unit": "iter/sec",
            "range": "stddev: 0.0013287576234124988",
            "extra": "mean: 174.03458080002565 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.238284930391341,
            "unit": "iter/sec",
            "range": "stddev: 0.0017942421787376403",
            "extra": "mean: 81.71079572732444 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.567024847945063,
            "unit": "iter/sec",
            "range": "stddev: 0.0015476381897028628",
            "extra": "mean: 60.360868000028255 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.31087047391991,
            "unit": "iter/sec",
            "range": "stddev: 0.0007876336926099336",
            "extra": "mean: 38.007104363621444 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 35.81115877829992,
            "unit": "iter/sec",
            "range": "stddev: 0.0005179930680612251",
            "extra": "mean: 27.92425696668488 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 34.73228627260145,
            "unit": "iter/sec",
            "range": "stddev: 0.0010532847451124342",
            "extra": "mean: 28.791654892838128 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 36.03870945680942,
            "unit": "iter/sec",
            "range": "stddev: 0.0006314897469338001",
            "extra": "mean: 27.747941451634098 msec\nrounds: 31"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03456c3c6abdac9092302bb0351f28fc1515a563",
          "message": "Merge pull request #259 from stac-utils/dependabot/github_actions/all-1590fac0fc\n\nBump the all group with 5 updates",
          "timestamp": "2026-03-16T16:54:10+01:00",
          "tree_id": "70e97dc91adf8d9589afc03818bd93759288a495",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/03456c3c6abdac9092302bb0351f28fc1515a563"
        },
        "date": 1773676737187,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.697813108675682,
            "unit": "iter/sec",
            "range": "stddev: 0.002414217746488639",
            "extra": "mean: 175.50593200001003 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.409730254239745,
            "unit": "iter/sec",
            "range": "stddev: 0.0012972809651345474",
            "extra": "mean: 80.58192881818306 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 14.959410946727187,
            "unit": "iter/sec",
            "range": "stddev: 0.004126572196101861",
            "extra": "mean: 66.84755192307753 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.62917121899607,
            "unit": "iter/sec",
            "range": "stddev: 0.0006297943146710465",
            "extra": "mean: 37.55280221739099 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 36.297411318711056,
            "unit": "iter/sec",
            "range": "stddev: 0.00036794192156125054",
            "extra": "mean: 27.550174066669797 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 34.07102751154804,
            "unit": "iter/sec",
            "range": "stddev: 0.0003491288226878437",
            "extra": "mean: 29.35045031034241 msec\nrounds: 29"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 34.28776945745961,
            "unit": "iter/sec",
            "range": "stddev: 0.0003143273354094514",
            "extra": "mean: 29.164918448273134 msec\nrounds: 29"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee23d725ea194598df7cf2b376c1904c302a7e0c",
          "message": "Merge pull request #266 from stac-utils/fix/pin-github-actions\n\nci: pin GitHub Actions to SHA digests (fix zizmor unpinned-uses)",
          "timestamp": "2026-04-02T18:14:55+02:00",
          "tree_id": "397c2bf3b72cddc46d35e9d07f1f5c7a1c3ca82c",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/ee23d725ea194598df7cf2b376c1904c302a7e0c"
        },
        "date": 1775146747784,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.957133837429276,
            "unit": "iter/sec",
            "range": "stddev: 0.0017767547358323338",
            "extra": "mean: 167.86596160000613 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.836130980915794,
            "unit": "iter/sec",
            "range": "stddev: 0.0009622725452433112",
            "extra": "mean: 77.90509472727857 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.36245788722808,
            "unit": "iter/sec",
            "range": "stddev: 0.001522238290764253",
            "extra": "mean: 57.595532066667 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.3136140147692,
            "unit": "iter/sec",
            "range": "stddev: 0.0013098729806888204",
            "extra": "mean: 36.611778999998805 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 37.19420643699737,
            "unit": "iter/sec",
            "range": "stddev: 0.000715306066582475",
            "extra": "mean: 26.885907666665315 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 34.47480067337934,
            "unit": "iter/sec",
            "range": "stddev: 0.0006607321405004341",
            "extra": "mean: 29.006694178573664 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 35.229328750361,
            "unit": "iter/sec",
            "range": "stddev: 0.00030209969685107154",
            "extra": "mean: 28.385440071427784 msec\nrounds: 28"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6f4de5374b2e7659c42c81fa9c2f97e1a4e12e00",
          "message": "Merge pull request #267 from stac-utils/dependabot/github_actions/all-3bd5eed1f4\n\nBump the all group across 1 directory with 2 updates",
          "timestamp": "2026-04-02T18:18:33+02:00",
          "tree_id": "05c797cc1d5ef11a8d3c6d8406808fe77f95b2f5",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/6f4de5374b2e7659c42c81fa9c2f97e1a4e12e00"
        },
        "date": 1775146993559,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.605507340108283,
            "unit": "iter/sec",
            "range": "stddev: 0.006085452245600441",
            "extra": "mean: 178.39598439999236 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.277880268127092,
            "unit": "iter/sec",
            "range": "stddev: 0.001863530854808189",
            "extra": "mean: 81.44728390909316 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.813602551497365,
            "unit": "iter/sec",
            "range": "stddev: 0.0014457261838512453",
            "extra": "mean: 59.47565353333175 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.956573883032473,
            "unit": "iter/sec",
            "range": "stddev: 0.001153262348594155",
            "extra": "mean: 37.096702434779345 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 36.49102644850551,
            "unit": "iter/sec",
            "range": "stddev: 0.0007295923732757123",
            "extra": "mean: 27.403997566666288 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 33.09304410971117,
            "unit": "iter/sec",
            "range": "stddev: 0.00078555714912008",
            "extra": "mean: 30.21783057142662 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 33.386603039994455,
            "unit": "iter/sec",
            "range": "stddev: 0.0006606789271112477",
            "extra": "mean: 29.952133758624104 msec\nrounds: 29"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "05db331cfc9e7a369ae4d3fcd68056de61555f71",
          "message": "Merge pull request #270 from stac-utils/dependabot/github_actions/all-577dc557c0\n\nBump the all group across 1 directory with 3 updates",
          "timestamp": "2026-05-05T17:57:57+02:00",
          "tree_id": "f7094bf7fc2a02592a9edb597fc1007b438c5268",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/05db331cfc9e7a369ae4d3fcd68056de61555f71"
        },
        "date": 1777998520804,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.528488615855707,
            "unit": "iter/sec",
            "range": "stddev: 0.005688294848819506",
            "extra": "mean: 180.88126239999838 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.849945684748716,
            "unit": "iter/sec",
            "range": "stddev: 0.0019251912630950903",
            "extra": "mean: 84.38857245455851 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.49365486128668,
            "unit": "iter/sec",
            "range": "stddev: 0.0013777198651778802",
            "extra": "mean: 60.629375866665214 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.186708764801853,
            "unit": "iter/sec",
            "range": "stddev: 0.0010013221922785128",
            "extra": "mean: 38.18731131817996 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 35.194437642085404,
            "unit": "iter/sec",
            "range": "stddev: 0.0007470363310909216",
            "extra": "mean: 28.413580866659533 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 33.11171034896905,
            "unit": "iter/sec",
            "range": "stddev: 0.000489272773517441",
            "extra": "mean: 30.20079571429132 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 33.42838220245448,
            "unit": "iter/sec",
            "range": "stddev: 0.000334486207882113",
            "extra": "mean: 29.914699249985688 msec\nrounds: 28"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97861a4754425befbddc7d9b9bd1c5e0cf9c2254",
          "message": "Merge pull request #271 from stac-utils/ci/dep-update-052026\n\nci: update lock and ci",
          "timestamp": "2026-05-05T18:28:14+02:00",
          "tree_id": "46ce4c7a5a325704decf4260bfd4fc8cdaacd1fc",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/97861a4754425befbddc7d9b9bd1c5e0cf9c2254"
        },
        "date": 1778000383749,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.845099987215666,
            "unit": "iter/sec",
            "range": "stddev: 0.0018837615713880973",
            "extra": "mean: 171.08347199999798 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.498060088040894,
            "unit": "iter/sec",
            "range": "stddev: 0.001319847160615954",
            "extra": "mean: 80.01241736362564 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.1547687280722,
            "unit": "iter/sec",
            "range": "stddev: 0.0009706621028342791",
            "extra": "mean: 58.2928289999965 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.7524917245174,
            "unit": "iter/sec",
            "range": "stddev: 0.0009547546359306078",
            "extra": "mean: 36.03280058332814 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 37.48502651246175,
            "unit": "iter/sec",
            "range": "stddev: 0.000579766610545829",
            "extra": "mean: 26.677318733322863 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 35.13129353637053,
            "unit": "iter/sec",
            "range": "stddev: 0.0006912157893515615",
            "extra": "mean: 28.464650724139307 msec\nrounds: 29"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 34.86686816791138,
            "unit": "iter/sec",
            "range": "stddev: 0.0005507810041706037",
            "extra": "mean: 28.680522586204585 msec\nrounds: 29"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c8e09647d560d0ca4d65ee13e172591250bc13eb",
          "message": "Merge pull request #274 from stac-utils/dependabot/github_actions/all-3ccd49461c\n\nBump benchmark-action/github-action-benchmark from 1.22.0 to 1.22.1 in the all group",
          "timestamp": "2026-05-12T12:46:50+02:00",
          "tree_id": "9e4305528afa859d295f2770e55b376af252f8b5",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/c8e09647d560d0ca4d65ee13e172591250bc13eb"
        },
        "date": 1778583050690,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.745528136518733,
            "unit": "iter/sec",
            "range": "stddev: 0.0029110017024657556",
            "extra": "mean: 174.04840360000549 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.54020289295886,
            "unit": "iter/sec",
            "range": "stddev: 0.0012843514871073091",
            "extra": "mean: 79.74352636363525 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.1053407711283,
            "unit": "iter/sec",
            "range": "stddev: 0.0012825091635755995",
            "extra": "mean: 58.46127319999823 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.95174060039956,
            "unit": "iter/sec",
            "range": "stddev: 0.001031324729412409",
            "extra": "mean: 35.77594734782654 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 39.93007507080792,
            "unit": "iter/sec",
            "range": "stddev: 0.00022113719580438827",
            "extra": "mean: 25.043779612903357 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 36.82842674933977,
            "unit": "iter/sec",
            "range": "stddev: 0.0007520105444757105",
            "extra": "mean: 27.152938321426593 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 35.6335743546947,
            "unit": "iter/sec",
            "range": "stddev: 0.0006478583703279912",
            "extra": "mean: 28.063421032256077 msec\nrounds: 31"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c5e2f8fe870e9cd844a1039e2868180b0150d1b",
          "message": "Merge pull request #273 from stac-utils/feat/update-titiler-2.0\n\nfeat: update for titiler 2.0",
          "timestamp": "2026-05-12T12:46:15+02:00",
          "tree_id": "0d1a895121968f70ad2ad8949b0afb7fc6ff464f",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/6c5e2f8fe870e9cd844a1039e2868180b0150d1b"
        },
        "date": 1778583465058,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.650688021388422,
            "unit": "iter/sec",
            "range": "stddev: 0.0010701288966689663",
            "extra": "mean: 176.96960019999324 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.138317317596435,
            "unit": "iter/sec",
            "range": "stddev: 0.0013912363838193673",
            "extra": "mean: 82.38374181817935 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.71385846890443,
            "unit": "iter/sec",
            "range": "stddev: 0.0013857501054667265",
            "extra": "mean: 59.83058920000227 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.493808740740036,
            "unit": "iter/sec",
            "range": "stddev: 0.0009473974833205661",
            "extra": "mean: 37.744667434783764 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 35.71678745937675,
            "unit": "iter/sec",
            "range": "stddev: 0.00048194137453108296",
            "extra": "mean: 27.99803876923061 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 33.148530787205445,
            "unit": "iter/sec",
            "range": "stddev: 0.00048448684114121333",
            "extra": "mean: 30.167249535716273 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 33.2209969014327,
            "unit": "iter/sec",
            "range": "stddev: 0.0007001459276256163",
            "extra": "mean: 30.10144466666723 msec\nrounds: 27"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e76bf982afd7d219a3fe2a6df7ffb82a0d2dac3c",
          "message": "Merge pull request #279 from stac-utils/dependabot/github_actions/all-122e8094b9\n\nbuild(deps): bump the all group with 5 updates",
          "timestamp": "2026-06-01T15:57:44+02:00",
          "tree_id": "40f54a5c94b6c24eb891291bcea06293f9008902",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/e76bf982afd7d219a3fe2a6df7ffb82a0d2dac3c"
        },
        "date": 1780322575160,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.735685695271169,
            "unit": "iter/sec",
            "range": "stddev: 0.001396014284254571",
            "extra": "mean: 174.3470708000018 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.51444081143941,
            "unit": "iter/sec",
            "range": "stddev: 0.0010267651180421015",
            "extra": "mean: 79.9076854545433 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.635942096412816,
            "unit": "iter/sec",
            "range": "stddev: 0.0019445368532902522",
            "extra": "mean: 60.11081273333048 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 26.716356239528288,
            "unit": "iter/sec",
            "range": "stddev: 0.0012311316356087329",
            "extra": "mean: 37.430253999998925 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 36.9314717534278,
            "unit": "iter/sec",
            "range": "stddev: 0.0012654258778865889",
            "extra": "mean: 27.07717706666225 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 33.910626013953966,
            "unit": "iter/sec",
            "range": "stddev: 0.0011426440536515515",
            "extra": "mean: 29.489281607143067 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 36.63951731764024,
            "unit": "iter/sec",
            "range": "stddev: 0.0004421403021576734",
            "extra": "mean: 27.29293596666859 msec\nrounds: 30"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f53d8457b282c6eb30b9ad8ae356d4973c4fc51a",
          "message": "Merge pull request #278 from stac-utils/fix/catch-null-byte-error\n\nfix: catch null byte error from pgstac",
          "timestamp": "2026-06-01T16:48:11+02:00",
          "tree_id": "ddbd5ff5a09558b963ce0475d198e65191e3d412",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/f53d8457b282c6eb30b9ad8ae356d4973c4fc51a"
        },
        "date": 1780325526470,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.735228796933434,
            "unit": "iter/sec",
            "range": "stddev: 0.0013441390384843145",
            "extra": "mean: 174.36096019999923 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.420746056424607,
            "unit": "iter/sec",
            "range": "stddev: 0.0009017643634529082",
            "extra": "mean: 80.51046172727699 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.10023579207368,
            "unit": "iter/sec",
            "range": "stddev: 0.0016951565981348244",
            "extra": "mean: 58.47872579999868 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 28.01802196161304,
            "unit": "iter/sec",
            "range": "stddev: 0.0008159421726116296",
            "extra": "mean: 35.691313304346785 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 39.66058243266309,
            "unit": "iter/sec",
            "range": "stddev: 0.00019875636135956477",
            "extra": "mean: 25.21395145161646 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 36.13119462225815,
            "unit": "iter/sec",
            "range": "stddev: 0.001057978903097712",
            "extra": "mean: 27.67691493333473 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 37.17435460531306,
            "unit": "iter/sec",
            "range": "stddev: 0.0005200546606376349",
            "extra": "mean: 26.900265266665237 msec\nrounds: 30"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "0600c583a3db38bd31ab5eeda24aaa22be317c40",
          "message": "2.1.0 -> 3.0.0",
          "timestamp": "2026-06-01T17:08:06+02:00",
          "tree_id": "594e3a6b7309fbf9e03186a6c5dee33d8d76f817",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/0600c583a3db38bd31ab5eeda24aaa22be317c40"
        },
        "date": 1780326761783,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.806185885126955,
            "unit": "iter/sec",
            "range": "stddev: 0.0023876785328057573",
            "extra": "mean: 172.23010420000264 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.743829500026695,
            "unit": "iter/sec",
            "range": "stddev: 0.0014788272993430144",
            "extra": "mean: 78.46934863636595 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.30559158858485,
            "unit": "iter/sec",
            "range": "stddev: 0.001234534963823317",
            "extra": "mean: 57.78479140000172 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 28.180389667697675,
            "unit": "iter/sec",
            "range": "stddev: 0.0014118547567910772",
            "extra": "mean: 35.48566970833159 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 37.41425434379984,
            "unit": "iter/sec",
            "range": "stddev: 0.0014475383597052668",
            "extra": "mean: 26.727781096771114 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 37.0235714269938,
            "unit": "iter/sec",
            "range": "stddev: 0.00048699064005548607",
            "extra": "mean: 27.009819999993365 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 36.79095095068234,
            "unit": "iter/sec",
            "range": "stddev: 0.0007372148188804514",
            "extra": "mean: 27.180596700000592 msec\nrounds: 30"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "a1f51c0655bd639eee5b45dd76f1bc9ff8bc5eb2",
          "message": "ci: update release workflow",
          "timestamp": "2026-06-01T22:54:54+02:00",
          "tree_id": "cbcceddd224a909c6b5ce42634f01cdc4b26fc33",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/a1f51c0655bd639eee5b45dd76f1bc9ff8bc5eb2"
        },
        "date": 1780347541648,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.829906036512527,
            "unit": "iter/sec",
            "range": "stddev: 0.001218129410826846",
            "extra": "mean: 171.52935120000734 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.785310925592604,
            "unit": "iter/sec",
            "range": "stddev: 0.0016311477577676146",
            "extra": "mean: 78.21475800000144 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.660258860652835,
            "unit": "iter/sec",
            "range": "stddev: 0.0011686921631455073",
            "extra": "mean: 56.624311562499585 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.383273954207304,
            "unit": "iter/sec",
            "range": "stddev: 0.002899456179888901",
            "extra": "mean: 36.51864279166498 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 40.635196541453126,
            "unit": "iter/sec",
            "range": "stddev: 0.00018113735381441637",
            "extra": "mean: 24.609207906251207 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 37.65849895815899,
            "unit": "iter/sec",
            "range": "stddev: 0.00037827668929826775",
            "extra": "mean: 26.55443067741665 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 37.074860747959825,
            "unit": "iter/sec",
            "range": "stddev: 0.00018414289816854896",
            "extra": "mean: 26.972454645160834 msec\nrounds: 31"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "f72fdc41f5591e8b8226cf03f681f684f450dfa3",
          "message": "ci: update release workflow",
          "timestamp": "2026-06-01T23:08:46+02:00",
          "tree_id": "cd0db52a4e57b101d9e2e0437a6fbd700aa88ab2",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/f72fdc41f5591e8b8226cf03f681f684f450dfa3"
        },
        "date": 1780348369311,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.71699372026991,
            "unit": "iter/sec",
            "range": "stddev: 0.002553709550840977",
            "extra": "mean: 174.91710660000308 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.447581874805572,
            "unit": "iter/sec",
            "range": "stddev: 0.0015739011161045213",
            "extra": "mean: 80.33688872728301 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.645773668361166,
            "unit": "iter/sec",
            "range": "stddev: 0.00288643273350892",
            "extra": "mean: 60.07530919999908 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.18727309561273,
            "unit": "iter/sec",
            "range": "stddev: 0.0019486118514142963",
            "extra": "mean: 36.78191617390904 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 37.3192264832833,
            "unit": "iter/sec",
            "range": "stddev: 0.0011998315873048581",
            "extra": "mean: 26.795839416659344 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 35.38157990784151,
            "unit": "iter/sec",
            "range": "stddev: 0.0003670457005732347",
            "extra": "mean: 28.26329413793003 msec\nrounds: 29"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 35.55171690728568,
            "unit": "iter/sec",
            "range": "stddev: 0.0006610275788945299",
            "extra": "mean: 28.128036758614833 msec\nrounds: 29"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "76c074bb2cf57a7b33b58809afe33205a07e2d28",
          "message": "Merge pull request #280 from stac-utils/dependabot/github_actions/all-984b8abbd7\n\nbuild(deps): bump docker/setup-qemu-action from 4.0.0 to 4.1.0 in the all group",
          "timestamp": "2026-06-01T23:09:31+02:00",
          "tree_id": "4024a85eeebcf0ad70616329dc4bea7d1cd50167",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/76c074bb2cf57a7b33b58809afe33205a07e2d28"
        },
        "date": 1780348416571,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.322436673249553,
            "unit": "iter/sec",
            "range": "stddev: 0.013908273150052332",
            "extra": "mean: 187.88386999999034 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.94606661045205,
            "unit": "iter/sec",
            "range": "stddev: 0.0050563076159867645",
            "extra": "mean: 83.70956170000454 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.17725084794585,
            "unit": "iter/sec",
            "range": "stddev: 0.0016922862498084492",
            "extra": "mean: 58.2165335333381 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.691430212935632,
            "unit": "iter/sec",
            "range": "stddev: 0.0004975890576018285",
            "extra": "mean: 36.11225539130388 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 37.866660969571356,
            "unit": "iter/sec",
            "range": "stddev: 0.0007601571176124254",
            "extra": "mean: 26.408454677415932 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 35.8392193984827,
            "unit": "iter/sec",
            "range": "stddev: 0.00023849362934014393",
            "extra": "mean: 27.902393433332882 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 36.150310663661756,
            "unit": "iter/sec",
            "range": "stddev: 0.00013393783117895616",
            "extra": "mean: 27.66227956666493 msec\nrounds: 30"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb58e0b14f8c3f8a8a0e12c32cfb07231ec27172",
          "message": "Merge pull request #282 from stac-utils/dependabot/github_actions/all-3dabcd880e\n\nbuild(deps): bump the all group with 3 updates",
          "timestamp": "2026-06-09T10:12:19+02:00",
          "tree_id": "5b879f32ee4e23847e14cac0adf1bdb2062d9072",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/fb58e0b14f8c3f8a8a0e12c32cfb07231ec27172"
        },
        "date": 1780993043307,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.994523993904169,
            "unit": "iter/sec",
            "range": "stddev: 0.014232968691203324",
            "extra": "mean: 200.21928039999466 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.267736095630807,
            "unit": "iter/sec",
            "range": "stddev: 0.0010145278036088098",
            "extra": "mean: 81.51463254545827 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.824306926853787,
            "unit": "iter/sec",
            "range": "stddev: 0.001706336451572995",
            "extra": "mean: 59.43781246666806 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.317834199821426,
            "unit": "iter/sec",
            "range": "stddev: 0.00211608054753376",
            "extra": "mean: 36.606123043478206 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 38.18587994780233,
            "unit": "iter/sec",
            "range": "stddev: 0.0006277473164293741",
            "extra": "mean: 26.187690354836302 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 35.95608214819992,
            "unit": "iter/sec",
            "range": "stddev: 0.0005287447262479382",
            "extra": "mean: 27.81170639999952 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 35.186651176567885,
            "unit": "iter/sec",
            "range": "stddev: 0.0018975046651464066",
            "extra": "mean: 28.41986851723865 msec\nrounds: 29"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc0aa7547f97a1064043bc8ebd65f1b8b4597c5b",
          "message": "Merge pull request #286 from stac-utils/dependabot/github_actions/all-99d7bee6f1\n\nbuild(deps): bump the all group across 1 directory with 8 updates",
          "timestamp": "2026-07-20T17:23:24-04:00",
          "tree_id": "e5f41d7976b5513b635fb6d3d62688bf49038311",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/cc0aa7547f97a1064043bc8ebd65f1b8b4597c5b"
        },
        "date": 1784582857492,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.510995319074186,
            "unit": "iter/sec",
            "range": "stddev: 0.0010596084043468573",
            "extra": "mean: 181.45542539999724 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.021436327127056,
            "unit": "iter/sec",
            "range": "stddev: 0.001632037590926588",
            "extra": "mean: 83.184735399999 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.174782331738598,
            "unit": "iter/sec",
            "range": "stddev: 0.003083002766590656",
            "extra": "mean: 61.824634142851664 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 25.416514224383356,
            "unit": "iter/sec",
            "range": "stddev: 0.002321822719931142",
            "extra": "mean: 39.34449827272731 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 36.50154064425203,
            "unit": "iter/sec",
            "range": "stddev: 0.000514026634406818",
            "extra": "mean: 27.396103899999957 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 34.77135923226351,
            "unit": "iter/sec",
            "range": "stddev: 0.0005288821373394916",
            "extra": "mean: 28.759301392857953 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 34.84221246929654,
            "unit": "iter/sec",
            "range": "stddev: 0.0010688123713092678",
            "extra": "mean: 28.700818034480857 msec\nrounds: 29"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "781627222111964a240ff5baa4deb0278d315f33",
          "message": "Merge pull request #289 from pantierra/fix/exclude-healthz-from-cache-control\n\nfix: exclude /healthz from default Cache-Control paths.",
          "timestamp": "2026-07-22T10:01:10-04:00",
          "tree_id": "c8e03022917f4443e610aa0f4ae3917e91225c52",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/781627222111964a240ff5baa4deb0278d315f33"
        },
        "date": 1784729137552,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.681091802584952,
            "unit": "iter/sec",
            "range": "stddev: 0.0028241123677563594",
            "extra": "mean: 176.0225031999994 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.38523617786348,
            "unit": "iter/sec",
            "range": "stddev: 0.002252951635575633",
            "extra": "mean: 80.74129436363364 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.136265104662158,
            "unit": "iter/sec",
            "range": "stddev: 0.0042939127387405995",
            "extra": "mean: 61.972209399997766 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.473128094435047,
            "unit": "iter/sec",
            "range": "stddev: 0.0019333493165233843",
            "extra": "mean: 36.399204217395244 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 39.14202791016292,
            "unit": "iter/sec",
            "range": "stddev: 0.0002611420344934795",
            "extra": "mean: 25.547986483867327 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 35.93783853631304,
            "unit": "iter/sec",
            "range": "stddev: 0.0010794212537477458",
            "extra": "mean: 27.82582483333158 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 36.331630998471546,
            "unit": "iter/sec",
            "range": "stddev: 0.0007300572434252531",
            "extra": "mean: 27.52422537931395 msec\nrounds: 29"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e913d329bd480ca3e8f22ac57224534174708df7",
          "message": "Merge pull request #288 from pantierra/feat/response-compression\n\nfeat: add response compression via starlette-cramjam.",
          "timestamp": "2026-07-22T10:14:51-04:00",
          "tree_id": "ce37038c939523b746cd0d250dbd9238054f9571",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/e913d329bd480ca3e8f22ac57224534174708df7"
        },
        "date": 1784729944700,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.819023237938732,
            "unit": "iter/sec",
            "range": "stddev: 0.0021718065247409136",
            "extra": "mean: 171.8501472000014 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.686256123687947,
            "unit": "iter/sec",
            "range": "stddev: 0.001197543128389124",
            "extra": "mean: 78.82546199999751 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.17831980859586,
            "unit": "iter/sec",
            "range": "stddev: 0.0029567378468995796",
            "extra": "mean: 58.2129108749978 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 28.537716098861246,
            "unit": "iter/sec",
            "range": "stddev: 0.0006125556242593749",
            "extra": "mean: 35.04134656521808 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 39.81021113826812,
            "unit": "iter/sec",
            "range": "stddev: 0.00026341471467329755",
            "extra": "mean: 25.119183531250755 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 36.3053599679609,
            "unit": "iter/sec",
            "range": "stddev: 0.0012356762129674193",
            "extra": "mean: 27.544142266665023 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 37.22220491527672,
            "unit": "iter/sec",
            "range": "stddev: 0.00028674171605599377",
            "extra": "mean: 26.86568413333248 msec\nrounds: 30"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "40733c5e91a8711a9735539a02075fe7c0fed42d",
          "message": "Merge pull request #292 from stac-utils/dependabot/github_actions/all-72c2c13d08\n\nbuild(deps): bump the all group with 3 updates",
          "timestamp": "2026-07-29T14:21:49-04:00",
          "tree_id": "6791a0a76664bafff0ae91b204b2703cebfaf4ab",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/40733c5e91a8711a9735539a02075fe7c0fed42d"
        },
        "date": 1785349554499,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.977538597729547,
            "unit": "iter/sec",
            "range": "stddev: 0.0014475491640934003",
            "extra": "mean: 167.29293899998083 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 13.671061428627475,
            "unit": "iter/sec",
            "range": "stddev: 0.0013217873901743699",
            "extra": "mean: 73.14720990909893 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 19.134074061959073,
            "unit": "iter/sec",
            "range": "stddev: 0.000961924537173851",
            "extra": "mean: 52.262785058835156 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 33.346909971947994,
            "unit": "iter/sec",
            "range": "stddev: 0.001127143043233427",
            "extra": "mean: 29.987785999998724 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 49.512305097735066,
            "unit": "iter/sec",
            "range": "stddev: 0.0008164287752095879",
            "extra": "mean: 20.196999473687296 msec\nrounds: 38"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 45.312296539130415,
            "unit": "iter/sec",
            "range": "stddev: 0.0005954426592061676",
            "extra": "mean: 22.069064611113415 msec\nrounds: 36"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 46.47437503267902,
            "unit": "iter/sec",
            "range": "stddev: 0.0001519207631173165",
            "extra": "mean: 21.517233944444396 msec\nrounds: 36"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce6b34600448c6d9487ae76e580ce2ba8b37d7e3",
          "message": "Merge pull request #298 from stac-utils/fix/fastapi-openapi-tools\n\nfix: add upper limit for fastapi",
          "timestamp": "2026-07-29T14:21:22-04:00",
          "tree_id": "2f3d47f804f76d66b48c50fd4d1e255fe18b76e8",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/ce6b34600448c6d9487ae76e580ce2ba8b37d7e3"
        },
        "date": 1785349575242,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.839757059285367,
            "unit": "iter/sec",
            "range": "stddev: 0.0027418805697821615",
            "extra": "mean: 171.2400002000038 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 13.389092820330738,
            "unit": "iter/sec",
            "range": "stddev: 0.0012684586877515847",
            "extra": "mean: 74.6876590833357 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 18.826648455838686,
            "unit": "iter/sec",
            "range": "stddev: 0.001254775019001512",
            "extra": "mean: 53.11619868749773 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 32.568493781504,
            "unit": "iter/sec",
            "range": "stddev: 0.0010486011047893453",
            "extra": "mean: 30.704520961540773 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 46.95539815107645,
            "unit": "iter/sec",
            "range": "stddev: 0.0006525929672032092",
            "extra": "mean: 21.296805891892433 msec\nrounds: 37"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 43.001311610753504,
            "unit": "iter/sec",
            "range": "stddev: 0.0007560276875639235",
            "extra": "mean: 23.255104612900368 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 42.93565910417098,
            "unit": "iter/sec",
            "range": "stddev: 0.0006395828635151254",
            "extra": "mean: 23.29066377143038 msec\nrounds: 35"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "d3e01f12d7f71e7cdd97752d05a4c8a4b93cc5a6",
          "message": "Bump version: 3.0.0 → 3.0.1",
          "timestamp": "2026-07-29T14:33:45-04:00",
          "tree_id": "8de489ca32d079941e67515d47d9053a5f3a9703",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/d3e01f12d7f71e7cdd97752d05a4c8a4b93cc5a6"
        },
        "date": 1785350323040,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.6766910074017884,
            "unit": "iter/sec",
            "range": "stddev: 0.0022280348363903956",
            "extra": "mean: 176.15896280000243 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.912683569628976,
            "unit": "iter/sec",
            "range": "stddev: 0.0014477871780476102",
            "extra": "mean: 77.4432359166634 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.84573949789016,
            "unit": "iter/sec",
            "range": "stddev: 0.0026124409978145794",
            "extra": "mean: 56.03578378571683 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 30.58083659385603,
            "unit": "iter/sec",
            "range": "stddev: 0.0004832966240516084",
            "extra": "mean: 32.70021723999889 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 42.85695995876398,
            "unit": "iter/sec",
            "range": "stddev: 0.00022022305635273215",
            "extra": "mean: 23.333432911764575 msec\nrounds: 34"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 37.89031057965652,
            "unit": "iter/sec",
            "range": "stddev: 0.0002696367488311987",
            "extra": "mean: 26.391971580642167 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 38.009657866368165,
            "unit": "iter/sec",
            "range": "stddev: 0.00041099585919128484",
            "extra": "mean: 26.309102899998038 msec\nrounds: 30"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f15ebde5a23401ca6dc45705621bac55ba2634fb",
          "message": "Merge pull request #299 from stac-utils/fix/not-cache-list-endpoints\n\nfix: do not add cache-control to searches list endpoints",
          "timestamp": "2026-07-29T15:13:22-04:00",
          "tree_id": "000417e6a82ed7e091dcb6f81e744cde5fc8cd33",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/f15ebde5a23401ca6dc45705621bac55ba2634fb"
        },
        "date": 1785352746488,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.719846895897131,
            "unit": "iter/sec",
            "range": "stddev: 0.005047516565289593",
            "extra": "mean: 174.8298544000022 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 13.091137436698796,
            "unit": "iter/sec",
            "range": "stddev: 0.001058003227158887",
            "extra": "mean: 76.38755645454219 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 18.551096971639208,
            "unit": "iter/sec",
            "range": "stddev: 0.0012225557435248068",
            "extra": "mean: 53.905168062502895 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 32.19177869461766,
            "unit": "iter/sec",
            "range": "stddev: 0.0007489386442448668",
            "extra": "mean: 31.063831839996965 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 46.76199519378981,
            "unit": "iter/sec",
            "range": "stddev: 0.0003577199342974571",
            "extra": "mean: 21.38488736111081 msec\nrounds: 36"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 41.73281660758295,
            "unit": "iter/sec",
            "range": "stddev: 0.000512089118953823",
            "extra": "mean: 23.961958029410784 msec\nrounds: 34"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 41.53888907324804,
            "unit": "iter/sec",
            "range": "stddev: 0.00035406056474691824",
            "extra": "mean: 24.07382629411777 msec\nrounds: 34"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "c3ad3c0d532bc99b31f9f8eaa60e6e7344627f63",
          "message": "Bump version: 3.0.1 → 3.0.2",
          "timestamp": "2026-07-29T15:14:33-04:00",
          "tree_id": "9c0c64b8a8d4ab07a525de1d1ed74a5995c3e1da",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/c3ad3c0d532bc99b31f9f8eaa60e6e7344627f63"
        },
        "date": 1785352800421,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.808664631682326,
            "unit": "iter/sec",
            "range": "stddev: 0.0024051673031787006",
            "extra": "mean: 172.15660800000023 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 13.290977012776603,
            "unit": "iter/sec",
            "range": "stddev: 0.0012087799599385257",
            "extra": "mean: 75.23901358332807 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 18.35636038548613,
            "unit": "iter/sec",
            "range": "stddev: 0.001418481742292746",
            "extra": "mean: 54.47703024999839 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 31.527105275067285,
            "unit": "iter/sec",
            "range": "stddev: 0.0018762516761035568",
            "extra": "mean: 31.718738249998303 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 48.771291067016435,
            "unit": "iter/sec",
            "range": "stddev: 0.0004062948474287571",
            "extra": "mean: 20.50386565789091 msec\nrounds: 38"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 41.71830722629121,
            "unit": "iter/sec",
            "range": "stddev: 0.0016074311703354062",
            "extra": "mean: 23.97029185713921 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 44.59585588628014,
            "unit": "iter/sec",
            "range": "stddev: 0.0009560686093910091",
            "extra": "mean: 22.42360820588374 msec\nrounds: 34"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44eb3ea698ce432b20b414c467f73a7b06952154",
          "message": "Merge pull request #300 from stac-utils/refactor/use-uv-lock-in-docker\n\nrefactor: use uv lock in dockerimage",
          "timestamp": "2026-07-29T17:01:46-04:00",
          "tree_id": "6eb30b5f7921b1bcbf2b9d2b4eadd2a78b28bb02",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/44eb3ea698ce432b20b414c467f73a7b06952154"
        },
        "date": 1785359128419,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.781481120670019,
            "unit": "iter/sec",
            "range": "stddev: 0.008147079474383723",
            "extra": "mean: 172.96605819999797 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 13.258173367229102,
            "unit": "iter/sec",
            "range": "stddev: 0.0016950204235160202",
            "extra": "mean: 75.42517150000094 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 18.55520587587247,
            "unit": "iter/sec",
            "range": "stddev: 0.003175817437438961",
            "extra": "mean: 53.893231187497115 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 34.378551523218796,
            "unit": "iter/sec",
            "range": "stddev: 0.0008602811426001786",
            "extra": "mean: 29.087903814813544 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 50.777532163886875,
            "unit": "iter/sec",
            "range": "stddev: 0.00021762495775435762",
            "extra": "mean: 19.693749526315163 msec\nrounds: 38"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 47.5688686918375,
            "unit": "iter/sec",
            "range": "stddev: 0.0001413960380991749",
            "extra": "mean: 21.02215224999861 msec\nrounds: 36"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 47.44114491309483,
            "unit": "iter/sec",
            "range": "stddev: 0.0003271542155216191",
            "extra": "mean: 21.07874929729989 msec\nrounds: 37"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97265a107ede0783b49e07d8dbbe05f6ebee504c",
          "message": "Merge pull request #297 from stac-utils/feat/refactor-benchmark\n\nfeat: refactor benchmark",
          "timestamp": "2026-07-29T17:14:27-04:00",
          "tree_id": "c3549ad6ea1c73b02d2a9a5eb433afad498c58b4",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/97265a107ede0783b49e07d8dbbe05f6ebee504c"
        },
        "date": 1785359905282,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.959228574237665,
            "unit": "iter/sec",
            "range": "stddev: 0.002983873639267654",
            "extra": "mean: 167.80695480000531 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 13.597934698538792,
            "unit": "iter/sec",
            "range": "stddev: 0.0018462281847841072",
            "extra": "mean: 73.54057966666498 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 18.839850892199212,
            "unit": "iter/sec",
            "range": "stddev: 0.002051761388346663",
            "extra": "mean: 53.078976352942256 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 33.335082313985275,
            "unit": "iter/sec",
            "range": "stddev: 0.000859004830838624",
            "extra": "mean: 29.998426000000116 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 49.41166815437838,
            "unit": "iter/sec",
            "range": "stddev: 0.0005342323322526821",
            "extra": "mean: 20.23813478378567 msec\nrounds: 37"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 44.65518764111953,
            "unit": "iter/sec",
            "range": "stddev: 0.000759443896045426",
            "extra": "mean: 22.39381475757537 msec\nrounds: 33"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 44.39581904277022,
            "unit": "iter/sec",
            "range": "stddev: 0.0005998736063981577",
            "extra": "mean: 22.524643571427664 msec\nrounds: 35"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19a4c2418297d73bdda1c8c2e1610e3d103806fa",
          "message": "Merge pull request #306 from stac-utils/feat/update-for-titiler-2.2\n\nFeat/update for titiler 2.2",
          "timestamp": "2026-08-04T16:15:06+02:00",
          "tree_id": "51c170001bf53074fb35186a04ad5212899545bc",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/19a4c2418297d73bdda1c8c2e1610e3d103806fa"
        },
        "date": 1785853192696,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.73589045371558,
            "unit": "iter/sec",
            "range": "stddev: 0.0073068856336675325",
            "extra": "mean: 174.340847000002 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 13.414293558246563,
            "unit": "iter/sec",
            "range": "stddev: 0.0015523945379799643",
            "extra": "mean: 74.54734724999668 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 18.828099744697667,
            "unit": "iter/sec",
            "range": "stddev: 0.0020413771770843143",
            "extra": "mean: 53.112104437497365 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 33.20820216273075,
            "unit": "iter/sec",
            "range": "stddev: 0.0007728668576986284",
            "extra": "mean: 30.113042407405313 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 48.574185976725644,
            "unit": "iter/sec",
            "range": "stddev: 0.0004949377756050979",
            "extra": "mean: 20.587066564103633 msec\nrounds: 39"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 42.56715225740898,
            "unit": "iter/sec",
            "range": "stddev: 0.0009628293430451402",
            "extra": "mean: 23.492292694443663 msec\nrounds: 36"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 45.309947107844785,
            "unit": "iter/sec",
            "range": "stddev: 0.0005445500212104324",
            "extra": "mean: 22.070208945948295 msec\nrounds: 37"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "37c00cb653ca38d0cd53009146f6da8c0ff34d38",
          "message": "Merge pull request #305 from stac-utils/dependabot/github_actions/all-9d10fca828\n\nbuild(deps): bump the all group with 2 updates",
          "timestamp": "2026-08-04T16:15:28+02:00",
          "tree_id": "4b61c2344d9d12315817682523bf30152527d5ff",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/37c00cb653ca38d0cd53009146f6da8c0ff34d38"
        },
        "date": 1785853240071,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.886030131167396,
            "unit": "iter/sec",
            "range": "stddev: 0.0020703750248187267",
            "extra": "mean: 169.89379560000089 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 13.366225192763316,
            "unit": "iter/sec",
            "range": "stddev: 0.001026599553863181",
            "extra": "mean: 74.81543858331936 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 18.763087909146392,
            "unit": "iter/sec",
            "range": "stddev: 0.002327141954531158",
            "extra": "mean: 53.29613147058447 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 32.72026737751727,
            "unit": "iter/sec",
            "range": "stddev: 0.0011649736863192344",
            "extra": "mean: 30.562097444445683 msec\nrounds: 27"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 48.15912529320311,
            "unit": "iter/sec",
            "range": "stddev: 0.0005625639578962678",
            "extra": "mean: 20.764496736844468 msec\nrounds: 38"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 44.25409194450542,
            "unit": "iter/sec",
            "range": "stddev: 0.0005221444100546798",
            "extra": "mean: 22.596780457138266 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 45.250446571954335,
            "unit": "iter/sec",
            "range": "stddev: 0.0004104903624983429",
            "extra": "mean: 22.09922941666144 msec\nrounds: 36"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "59f1befc6a3ed263cf5df7baa60bce7c2caa29ac",
          "message": "Merge pull request #307 from stac-utils/copilot/fix-publish-docker-job\n\nFix publish-docker: add packages:write permission for ghcr.io push",
          "timestamp": "2026-08-04T16:31:20+02:00",
          "tree_id": "8ce243875415da660640dfd6c05f6db7b446341c",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/59f1befc6a3ed263cf5df7baa60bce7c2caa29ac"
        },
        "date": 1785854106128,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.243223462686685,
            "unit": "iter/sec",
            "range": "stddev: 0.012373931819326398",
            "extra": "mean: 190.72236900000235 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.628358710580423,
            "unit": "iter/sec",
            "range": "stddev: 0.001148065244420394",
            "extra": "mean: 79.18685419999747 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.822546628710136,
            "unit": "iter/sec",
            "range": "stddev: 0.0010964277982340094",
            "extra": "mean: 56.108704375002816 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 30.618749807613508,
            "unit": "iter/sec",
            "range": "stddev: 0.0011100585115727752",
            "extra": "mean: 32.65972668000131 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 43.86428279613018,
            "unit": "iter/sec",
            "range": "stddev: 0.0004365309830255797",
            "extra": "mean: 22.797591485713806 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 40.451682654974235,
            "unit": "iter/sec",
            "range": "stddev: 0.0003060639704643558",
            "extra": "mean: 24.720850515152367 msec\nrounds: 33"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 40.36830488383597,
            "unit": "iter/sec",
            "range": "stddev: 0.0006078412114311592",
            "extra": "mean: 24.771909617646937 msec\nrounds: 34"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4cfb4dcbea6547daf17c7c763b22f743bf1cabca",
          "message": "Merge pull request #287 from pantierra/feat/prometheus-metrics-endpoint\n\nfeat: add optional prometheus metrics endpoint.",
          "timestamp": "2026-08-04T17:47:02+02:00",
          "tree_id": "a1c9550de17af64711c37299758f0fd53166f83d",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/4cfb4dcbea6547daf17c7c763b22f743bf1cabca"
        },
        "date": 1785858719591,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.263504244397246,
            "unit": "iter/sec",
            "range": "stddev: 0.0015528402592896943",
            "extra": "mean: 189.98749759999782 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.993009375139971,
            "unit": "iter/sec",
            "range": "stddev: 0.0026282974167735835",
            "extra": "mean: 83.38190763636662 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.883913843318993,
            "unit": "iter/sec",
            "range": "stddev: 0.0015836863595852732",
            "extra": "mean: 59.22797340000064 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 29.14979359042917,
            "unit": "iter/sec",
            "range": "stddev: 0.000691278165800393",
            "extra": "mean: 34.30556023999884 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 42.691474964123024,
            "unit": "iter/sec",
            "range": "stddev: 0.0006732348968901226",
            "extra": "mean: 23.423880314287057 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 38.48392335653558,
            "unit": "iter/sec",
            "range": "stddev: 0.0005546520196435447",
            "extra": "mean: 25.984876612903182 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 37.654027610896144,
            "unit": "iter/sec",
            "range": "stddev: 0.0011907932911202558",
            "extra": "mean: 26.557583967740673 msec\nrounds: 31"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "d4b2f2763b29ccc1415a50baf9d041949035a3f5",
          "message": "Bump version: 3.0.2 → 3.1.0",
          "timestamp": "2026-08-04T18:25:00+02:00",
          "tree_id": "0d8c09b18575588a7dcbde3c7f6a0149b4b8f3b5",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/d4b2f2763b29ccc1415a50baf9d041949035a3f5"
        },
        "date": 1785860977482,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.49038687777239,
            "unit": "iter/sec",
            "range": "stddev: 0.01407009861417588",
            "extra": "mean: 182.13652740000157 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.63981259513623,
            "unit": "iter/sec",
            "range": "stddev: 0.00677360975348244",
            "extra": "mean: 85.91203611111888 msec\nrounds: 9"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.86428966959062,
            "unit": "iter/sec",
            "range": "stddev: 0.0011812925303910109",
            "extra": "mean: 55.97759656250112 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 30.382465755500984,
            "unit": "iter/sec",
            "range": "stddev: 0.001067290788137262",
            "extra": "mean: 32.91372096153658 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 44.107401335738516,
            "unit": "iter/sec",
            "range": "stddev: 0.00035304288261351187",
            "extra": "mean: 22.67193191428711 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 40.52089919825777,
            "unit": "iter/sec",
            "range": "stddev: 0.0003238885894162254",
            "extra": "mean: 24.67862312500202 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 41.678167695754055,
            "unit": "iter/sec",
            "range": "stddev: 0.0007143580631397014",
            "extra": "mean: 23.993377235292296 msec\nrounds: 34"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e24ce5136b325d4c0b73bc3380ebea3b8fadea56",
          "message": "Merge pull request #309 from stac-utils/dependabot/github_actions/all-b6a7d2a68e\n\nbuild(deps): bump the all group across 1 directory with 2 updates",
          "timestamp": "2026-08-27T10:24:38+02:00",
          "tree_id": "4924371a24c0459ee7e8a4de9eec4a804ed95bc3",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/e24ce5136b325d4c0b73bc3380ebea3b8fadea56"
        },
        "date": 1787819313593,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.658309193100275,
            "unit": "iter/sec",
            "range": "stddev: 0.005025967192179058",
            "extra": "mean: 176.73123999999802 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.881352895261156,
            "unit": "iter/sec",
            "range": "stddev: 0.0020520122258065373",
            "extra": "mean: 77.63159724999724 msec\nrounds: 12"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.935750532915776,
            "unit": "iter/sec",
            "range": "stddev: 0.0017506802618523574",
            "extra": "mean: 55.754566733340496 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 30.0911064669085,
            "unit": "iter/sec",
            "range": "stddev: 0.001033280885701459",
            "extra": "mean: 33.23241041666947 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 43.61296653270121,
            "unit": "iter/sec",
            "range": "stddev: 0.0006143280399466101",
            "extra": "mean: 22.92896079999959 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 39.792090214212436,
            "unit": "iter/sec",
            "range": "stddev: 0.00048098967579802315",
            "extra": "mean: 25.130622558822825 msec\nrounds: 34"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 39.38235248381932,
            "unit": "iter/sec",
            "range": "stddev: 0.0008038003089975616",
            "extra": "mean: 25.392083939395473 msec\nrounds: 33"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26fa3537ce8def44630287e5bc1f50d660181a02",
          "message": "Merge pull request #311 from stac-utils/dependabot/github_actions/all-fea2e2487a\n\nbuild(deps): bump the all group across 1 directory with 2 updates",
          "timestamp": "2026-09-15T18:24:22+02:00",
          "tree_id": "eaa1ba1d552bbc14b48e4d718d4ffd3f6989fe1c",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/26fa3537ce8def44630287e5bc1f50d660181a02"
        },
        "date": 1789489736974,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 7.700784686472067,
            "unit": "iter/sec",
            "range": "stddev: 0.0007341549315541358",
            "extra": "mean: 129.85689650000154 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 17.327429716304692,
            "unit": "iter/sec",
            "range": "stddev: 0.0009234536383154087",
            "extra": "mean: 57.71196400000538 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 24.488030923907186,
            "unit": "iter/sec",
            "range": "stddev: 0.001080331167639954",
            "extra": "mean: 40.83627642856819 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 42.1160193877382,
            "unit": "iter/sec",
            "range": "stddev: 0.0005563107297647141",
            "extra": "mean: 23.743934363634168 msec\nrounds: 33"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 62.98418657904038,
            "unit": "iter/sec",
            "range": "stddev: 0.0011997032888054525",
            "extra": "mean: 15.877001106382085 msec\nrounds: 47"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 54.880256014798164,
            "unit": "iter/sec",
            "range": "stddev: 0.0017713196600624395",
            "extra": "mean: 18.221489340908967 msec\nrounds: 44"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 55.642912699907605,
            "unit": "iter/sec",
            "range": "stddev: 0.0007276467183444351",
            "extra": "mean: 17.97174072092852 msec\nrounds: 43"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1813a96c01687314746a513e2969fff0786a8f73",
          "message": "Merge pull request #312 from stac-utils/feat/upgrade-docker-image\n\nfeat: upgrade docker image to use wolfi-base and update dependencies",
          "timestamp": "2026-09-16T08:01:26+02:00",
          "tree_id": "95cf4d29ac65b628a46ee28a255551242eb9a5a4",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/1813a96c01687314746a513e2969fff0786a8f73"
        },
        "date": 1789538683667,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.451280351701046,
            "unit": "iter/sec",
            "range": "stddev: 0.0029187515693098504",
            "extra": "mean: 183.443142800013 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.602911710728751,
            "unit": "iter/sec",
            "range": "stddev: 0.0017373061920901115",
            "extra": "mean: 79.34674327272391 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.638224187204784,
            "unit": "iter/sec",
            "range": "stddev: 0.0018035074792442252",
            "extra": "mean: 56.695049874999626 msec\nrounds: 16"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 32.045072044989965,
            "unit": "iter/sec",
            "range": "stddev: 0.0009446647581721223",
            "extra": "mean: 31.20604623999725 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 48.147360362867104,
            "unit": "iter/sec",
            "range": "stddev: 0.00024392299831909724",
            "extra": "mean: 20.76957059459555 msec\nrounds: 37"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 43.617420488677304,
            "unit": "iter/sec",
            "range": "stddev: 0.0004540447227327273",
            "extra": "mean: 22.926619428574213 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 43.060677635475635,
            "unit": "iter/sec",
            "range": "stddev: 0.0005295532355232956",
            "extra": "mean: 23.223043735292908 msec\nrounds: 34"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "3a7853e146bf0faad13d563e4714829173c3744e",
          "message": "Bump version: 3.1.0 → 3.2.0",
          "timestamp": "2026-09-16T08:36:26+02:00",
          "tree_id": "acd3cf826453ba6d41cbb769927a364a9390a506",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/3a7853e146bf0faad13d563e4714829173c3744e"
        },
        "date": 1789540793228,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.359143902142582,
            "unit": "iter/sec",
            "range": "stddev: 0.0016815295461312177",
            "extra": "mean: 186.59696739999845 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.31230782166244,
            "unit": "iter/sec",
            "range": "stddev: 0.0016022152224941194",
            "extra": "mean: 81.21954181819486 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.592940331176933,
            "unit": "iter/sec",
            "range": "stddev: 0.0016523926673108712",
            "extra": "mean: 56.84098173333041 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 31.771573569630508,
            "unit": "iter/sec",
            "range": "stddev: 0.0008623347283955821",
            "extra": "mean: 31.474676499997788 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 47.14950108008857,
            "unit": "iter/sec",
            "range": "stddev: 0.00071465614373424",
            "extra": "mean: 21.20913216666685 msec\nrounds: 36"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 42.53735004265583,
            "unit": "iter/sec",
            "range": "stddev: 0.0004244053133695246",
            "extra": "mean: 23.508751696972535 msec\nrounds: 33"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 42.72163393999711,
            "unit": "iter/sec",
            "range": "stddev: 0.0005063724585813692",
            "extra": "mean: 23.407344424244357 msec\nrounds: 33"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a7c9e5dc4083ad5349630682ccc68a50a37965d9",
          "message": "Merge pull request #327 from stac-utils/dependabot/github_actions/all-464e92779a\n\nbuild(deps): bump the all group across 1 directory with 10 updates",
          "timestamp": "2026-10-30T12:29:37+01:00",
          "tree_id": "8059b13b563fe96655039e023199542677213c53",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/a7c9e5dc4083ad5349630682ccc68a50a37965d9"
        },
        "date": 1793359998182,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.260806502511601,
            "unit": "iter/sec",
            "range": "stddev: 0.005516116276009064",
            "extra": "mean: 190.08492320000414 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.13553204903139,
            "unit": "iter/sec",
            "range": "stddev: 0.0010407559058810006",
            "extra": "mean: 82.4026499999904 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.527251422926934,
            "unit": "iter/sec",
            "range": "stddev: 0.0014002587366268148",
            "extra": "mean: 60.506128599990916 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 29.223645759181586,
            "unit": "iter/sec",
            "range": "stddev: 0.0008828918114047448",
            "extra": "mean: 34.218865374995744 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 45.75953908366308,
            "unit": "iter/sec",
            "range": "stddev: 0.00038694652811467357",
            "extra": "mean: 21.85336697058246 msec\nrounds: 34"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 39.71082138087477,
            "unit": "iter/sec",
            "range": "stddev: 0.0006788035754061854",
            "extra": "mean: 25.18205278125052 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 40.86840308692609,
            "unit": "iter/sec",
            "range": "stddev: 0.0004025386161091955",
            "extra": "mean: 24.468780878788547 msec\nrounds: 33"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "055d9bc094f766f6fff59d6da61eb552c6a15514",
          "message": "Merge pull request #329 from stac-utils/dependabot/uv/all-ca9e16f720\n\nchore(deps): bump the all group across 1 directory with 14 updates",
          "timestamp": "2026-10-30T12:30:00+01:00",
          "tree_id": "acac3c38b244be1a5a9b61b69dd5f78c711c3a65",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/055d9bc094f766f6fff59d6da61eb552c6a15514"
        },
        "date": 1793360018080,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.964654844813284,
            "unit": "iter/sec",
            "range": "stddev: 0.010615894762147507",
            "extra": "mean: 201.42387160000226 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.795807819443533,
            "unit": "iter/sec",
            "range": "stddev: 0.0014716408952351388",
            "extra": "mean: 84.77588099999878 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.60013998518675,
            "unit": "iter/sec",
            "range": "stddev: 0.0012586938991962725",
            "extra": "mean: 60.24045585714077 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.795478478939987,
            "unit": "iter/sec",
            "range": "stddev: 0.0014577813196354824",
            "extra": "mean: 35.97707450000106 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 38.2670022239019,
            "unit": "iter/sec",
            "range": "stddev: 0.0022423210347464174",
            "extra": "mean: 26.132175030303035 msec\nrounds: 33"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 35.028525926419505,
            "unit": "iter/sec",
            "range": "stddev: 0.0040978673157054755",
            "extra": "mean: 28.548161064516044 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 35.15504935494715,
            "unit": "iter/sec",
            "range": "stddev: 0.00335558566820142",
            "extra": "mean: 28.445415903228596 msec\nrounds: 31"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "72f31dfd512fdde936aa21534a1269355af764f5",
          "message": "Merge pull request #343 from stac-utils/ci/pin-ubuntu-24.04\n\nci: pin Postgres test jobs to ubuntu-24.04",
          "timestamp": "2026-11-03T12:37:30+01:00",
          "tree_id": "eca8ecec96c2e78a863ca1e5f2d9c4b1d3917ab0",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/72f31dfd512fdde936aa21534a1269355af764f5"
        },
        "date": 1793706050821,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.90389482754862,
            "unit": "iter/sec",
            "range": "stddev: 0.004044370354907232",
            "extra": "mean: 203.91954459999795 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.087051162977033,
            "unit": "iter/sec",
            "range": "stddev: 0.004643770178847034",
            "extra": "mean: 90.19530850000024 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.432171860717038,
            "unit": "iter/sec",
            "range": "stddev: 0.0022791058018229054",
            "extra": "mean: 64.79969307142852 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.15415571198085,
            "unit": "iter/sec",
            "range": "stddev: 0.0013172040607233343",
            "extra": "mean: 36.82677563636361 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 40.93539851359309,
            "unit": "iter/sec",
            "range": "stddev: 0.0012149900075895921",
            "extra": "mean: 24.428734941176597 msec\nrounds: 34"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 35.369766180814246,
            "unit": "iter/sec",
            "range": "stddev: 0.0016560492907891251",
            "extra": "mean: 28.272734258063423 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 34.72188742124322,
            "unit": "iter/sec",
            "range": "stddev: 0.001572199018116218",
            "extra": "mean: 28.800277700001686 msec\nrounds: 30"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "10154151+lhoupert@users.noreply.github.com",
            "name": "Loïc Houpert",
            "username": "lhoupert"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc2aee8971a202e9ab05284a256b2e80c8a7093c",
          "message": "Merge pull request #339 from stac-utils/dependabot/github_actions/all-7313d4f700\n\nchore(deps): bump astral-sh/setup-uv from 10.3.2 to 10.3.3 in the all group across 1 directory",
          "timestamp": "2026-11-04T20:45:12Z",
          "tree_id": "7306a51330beaddaaff43fb5a632a5c0973eb5df",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/fc2aee8971a202e9ab05284a256b2e80c8a7093c"
        },
        "date": 1793825392312,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.9533819344441135,
            "unit": "iter/sec",
            "range": "stddev: 0.0027209173758913703",
            "extra": "mean: 201.88227219999817 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.331298278174348,
            "unit": "iter/sec",
            "range": "stddev: 0.0017592482500419417",
            "extra": "mean: 88.2511408181831 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.28513300650335,
            "unit": "iter/sec",
            "range": "stddev: 0.0018991270351702574",
            "extra": "mean: 61.40570049999943 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 28.162012579799626,
            "unit": "iter/sec",
            "range": "stddev: 0.0013261197808589155",
            "extra": "mean: 35.50882584000021 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 41.85655091036835,
            "unit": "iter/sec",
            "range": "stddev: 0.00032901548472699253",
            "extra": "mean: 23.891122852941248 msec\nrounds: 34"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 37.93870673993321,
            "unit": "iter/sec",
            "range": "stddev: 0.0004596254563108091",
            "extra": "mean: 26.358304906251018 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 38.540533708795934,
            "unit": "iter/sec",
            "range": "stddev: 0.00048284180770264643",
            "extra": "mean: 25.94670866666733 msec\nrounds: 33"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aab27630a80db2b3fd3459ba04c747cd7ade6fb8",
          "message": "Merge pull request #346 from stac-utils/ci/publish-on-dependency-merges\n\nci: run on pushes that change uv.lock or Dockerfile",
          "timestamp": "2026-11-05T13:56:16+01:00",
          "tree_id": "0f8b6352408d5510c29e22173341d566ec2c0a98",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/aab27630a80db2b3fd3459ba04c747cd7ade6fb8"
        },
        "date": 1793883602406,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 7.13799028263267,
            "unit": "iter/sec",
            "range": "stddev: 0.002139192824394975",
            "extra": "mean: 140.09545550000033 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 16.048246292178845,
            "unit": "iter/sec",
            "range": "stddev: 0.0026157721134521315",
            "extra": "mean: 62.31210450000089 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 23.44371979339752,
            "unit": "iter/sec",
            "range": "stddev: 0.0009867771608549779",
            "extra": "mean: 42.6553468823506 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 39.4971588151742,
            "unit": "iter/sec",
            "range": "stddev: 0.000667893438772857",
            "extra": "mean: 25.3182768076932 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 55.385397802933795,
            "unit": "iter/sec",
            "range": "stddev: 0.0005450790950671981",
            "extra": "mean: 18.055300488372215 msec\nrounds: 43"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 51.96711304804027,
            "unit": "iter/sec",
            "range": "stddev: 0.0005316527550207252",
            "extra": "mean: 19.242939261905196 msec\nrounds: 42"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 50.63713414480565,
            "unit": "iter/sec",
            "range": "stddev: 0.0005568964804826899",
            "extra": "mean: 19.748353000000492 msec\nrounds: 42"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "10154151+lhoupert@users.noreply.github.com",
            "name": "Loïc Houpert",
            "username": "lhoupert"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b13e7b65f101b44bb0edbff737f6142198f69acf",
          "message": "Merge pull request #347 from stac-utils/dependabot/uv/security-ecf67a28c9\n\nchore(deps): bump notebook from 7.6.2 to 7.6.3 in the security group across 1 directory",
          "timestamp": "2026-11-09T11:30:24Z",
          "tree_id": "4c2d7fd36f83e302cbae6d84bfc388d83d3727a3",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/b13e7b65f101b44bb0edbff737f6142198f69acf"
        },
        "date": 1794224182912,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.840349475400691,
            "unit": "iter/sec",
            "range": "stddev: 0.00269740756162392",
            "extra": "mean: 206.59665279999615 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.357902326646691,
            "unit": "iter/sec",
            "range": "stddev: 0.00196703959818217",
            "extra": "mean: 88.04442680000051 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 15.897746042661735,
            "unit": "iter/sec",
            "range": "stddev: 0.0018152144981509325",
            "extra": "mean: 62.90199864285739 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.648137796704106,
            "unit": "iter/sec",
            "range": "stddev: 0.0009723933970693588",
            "extra": "mean: 36.16880121739007 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 40.79696030722235,
            "unit": "iter/sec",
            "range": "stddev: 0.0009771664999410903",
            "extra": "mean: 24.511630093749126 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 37.18543651715239,
            "unit": "iter/sec",
            "range": "stddev: 0.0006027889373543315",
            "extra": "mean: 26.89224851612899 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 37.598008532940014,
            "unit": "iter/sec",
            "range": "stddev: 0.00047842253434798464",
            "extra": "mean: 26.597153387097336 msec\nrounds: 31"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a62b96b4574b064144f410c360bbc4d7bb890890",
          "message": "Merge pull request #349 from stac-utils/ci/benchmark-skip-pr-comment\n\nci: report benchmark alerts in the job summary on pull requests",
          "timestamp": "2026-11-09T13:57:38+01:00",
          "tree_id": "15cb4e186df6460a256583e8a25db25fe6c32505",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/a62b96b4574b064144f410c360bbc4d7bb890890"
        },
        "date": 1794229268998,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.153764262672896,
            "unit": "iter/sec",
            "range": "stddev: 0.004089186522283458",
            "extra": "mean: 194.03293379999695 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.85822517275435,
            "unit": "iter/sec",
            "range": "stddev: 0.004409798755703576",
            "extra": "mean: 84.32965181818406 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.584675495371627,
            "unit": "iter/sec",
            "range": "stddev: 0.0015447217392429453",
            "extra": "mean: 60.296627466667964 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 28.991147533333994,
            "unit": "iter/sec",
            "range": "stddev: 0.0010133728646919793",
            "extra": "mean: 34.493287954545465 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 42.16069830104613,
            "unit": "iter/sec",
            "range": "stddev: 0.0013771492353776148",
            "extra": "mean: 23.71877222857068 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 40.086113791374125,
            "unit": "iter/sec",
            "range": "stddev: 0.0006619246325354729",
            "extra": "mean: 24.946294499996746 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 39.149129252469756,
            "unit": "iter/sec",
            "range": "stddev: 0.00105684953350437",
            "extra": "mean: 25.543352281249376 msec\nrounds: 32"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "10154151+lhoupert@users.noreply.github.com",
            "name": "Loïc Houpert",
            "username": "lhoupert"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a017d2c4fcb8c750d60495cac4ea8f1196f6b4c1",
          "message": "Merge pull request #348 from stac-utils/dependabot/docker/docker-6a732032cd\n\nchore(deps): bump chainguard/wolfi-base from `629d9ac` to `24f549a` in the docker group",
          "timestamp": "2026-11-09T15:32:50Z",
          "tree_id": "6c31baa6cfa72e259429e32d83c0aad714fee494",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/a017d2c4fcb8c750d60495cac4ea8f1196f6b4c1"
        },
        "date": 1794238595089,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.130225189890511,
            "unit": "iter/sec",
            "range": "stddev: 0.0067156578776731216",
            "extra": "mean: 194.92321740000307 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.195709659125589,
            "unit": "iter/sec",
            "range": "stddev: 0.005782866995092878",
            "extra": "mean: 89.31992972726862 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.25208139100344,
            "unit": "iter/sec",
            "range": "stddev: 0.002792785483184052",
            "extra": "mean: 61.530580357145126 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 28.336318460191727,
            "unit": "iter/sec",
            "range": "stddev: 0.0020835237996812686",
            "extra": "mean: 35.290399541664165 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 40.464735924079456,
            "unit": "iter/sec",
            "range": "stddev: 0.001396343527245923",
            "extra": "mean: 24.712875968750048 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 35.93358319638501,
            "unit": "iter/sec",
            "range": "stddev: 0.0010145327365277106",
            "extra": "mean: 27.82912003333422 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 36.337369026542675,
            "unit": "iter/sec",
            "range": "stddev: 0.000898813365915933",
            "extra": "mean: 27.519879033332018 msec\nrounds: 30"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6bae636b04c525d7004d04b3ecfc8ccf511d7bd8",
          "message": "Merge pull request #350 from stac-utils/ci/release-please\n\nci: automate releases with release-please",
          "timestamp": "2026-11-10T14:10:05+01:00",
          "tree_id": "8348960fc28caafa5b7d8db68d6dcae67d5a3842",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/6bae636b04c525d7004d04b3ecfc8ccf511d7bd8"
        },
        "date": 1794316584553,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.096473158623114,
            "unit": "iter/sec",
            "range": "stddev: 0.004854654598143392",
            "extra": "mean: 196.21412079999345 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.813472820491217,
            "unit": "iter/sec",
            "range": "stddev: 0.0014434482222727201",
            "extra": "mean: 84.64911336363653 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.665854335891943,
            "unit": "iter/sec",
            "range": "stddev: 0.001647759911601683",
            "extra": "mean: 60.002924533330315 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 29.58253861076092,
            "unit": "iter/sec",
            "range": "stddev: 0.001074538513169905",
            "extra": "mean: 33.80372499999851 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 46.10246489761183,
            "unit": "iter/sec",
            "range": "stddev: 0.0003974981552869209",
            "extra": "mean: 21.690814194444542 msec\nrounds: 36"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 40.06465186736665,
            "unit": "iter/sec",
            "range": "stddev: 0.000511441033490298",
            "extra": "mean: 24.959657787879525 msec\nrounds: 33"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 41.14922205749764,
            "unit": "iter/sec",
            "range": "stddev: 0.00034598825066210667",
            "extra": "mean: 24.301795999999808 msec\nrounds: 34"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "10154151+lhoupert@users.noreply.github.com",
            "name": "Loïc Houpert",
            "username": "lhoupert"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "352646099e98a45e37231ec7e1057c1cb204ca12",
          "message": "Merge pull request #352 from stac-utils/dependabot/docker/docker-6a732032cd\n\nfix(deps): bump chainguard/wolfi-base from `24f549a` to `b7787f1` in the docker group",
          "timestamp": "2026-11-10T13:29:05Z",
          "tree_id": "8c1144d27b093e99cf1fd594e6989ec239950dcc",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/352646099e98a45e37231ec7e1057c1cb204ca12"
        },
        "date": 1794317620589,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.848413442227149,
            "unit": "iter/sec",
            "range": "stddev: 0.00959448647878734",
            "extra": "mean: 206.25303759999554 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.338221662474258,
            "unit": "iter/sec",
            "range": "stddev: 0.0012497057308051888",
            "extra": "mean: 88.197252599997 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.230918633521732,
            "unit": "iter/sec",
            "range": "stddev: 0.0018599460788008928",
            "extra": "mean: 61.61080728571327 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 27.41338751351768,
            "unit": "iter/sec",
            "range": "stddev: 0.000777669074405929",
            "extra": "mean: 36.478527125000326 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 40.82593536233135,
            "unit": "iter/sec",
            "range": "stddev: 0.0006513650547511623",
            "extra": "mean: 24.494233656252362 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 38.02237611764738,
            "unit": "iter/sec",
            "range": "stddev: 0.0006365740856037298",
            "extra": "mean: 26.3003026666676 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 38.68073093385161,
            "unit": "iter/sec",
            "range": "stddev: 0.0007362536991848814",
            "extra": "mean: 25.85266554838667 msec\nrounds: 31"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "10154151+lhoupert@users.noreply.github.com",
            "name": "Loïc Houpert",
            "username": "lhoupert"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d1e783c1473eea5b2ec38799eecdb4199699dca4",
          "message": "Merge pull request #353 from stac-utils/dependabot/github_actions/all-15b6d45bfc\n\nchore(deps): bump docker/login-action from 4.7.0 to 4.8.0 in the all group",
          "timestamp": "2026-11-10T13:29:32Z",
          "tree_id": "9cef2961b5996dea8921085d695ed8a0571e0d53",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/d1e783c1473eea5b2ec38799eecdb4199699dca4"
        },
        "date": 1794317718441,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.009161942531991,
            "unit": "iter/sec",
            "range": "stddev: 0.012463538976371836",
            "extra": "mean: 199.63419259999569 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.12602450273132,
            "unit": "iter/sec",
            "range": "stddev: 0.001995414424718919",
            "extra": "mean: 82.46725872727336 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.234607516094194,
            "unit": "iter/sec",
            "range": "stddev: 0.0016669803027281784",
            "extra": "mean: 58.02278926666418 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 29.057845911517013,
            "unit": "iter/sec",
            "range": "stddev: 0.0008261233394278774",
            "extra": "mean: 34.414113250000135 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 44.056877353140564,
            "unit": "iter/sec",
            "range": "stddev: 0.0009485290751733906",
            "extra": "mean: 22.69793185714093 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 40.565179073144236,
            "unit": "iter/sec",
            "range": "stddev: 0.0006802201288361926",
            "extra": "mean: 24.65168459374656 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 40.39706010860897,
            "unit": "iter/sec",
            "range": "stddev: 0.0005263968903652838",
            "extra": "mean: 24.754276606056568 msec\nrounds: 33"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "249776822+stac-utils-release-bot[bot]@users.noreply.github.com",
            "name": "stac-utils-release-bot[bot]",
            "username": "stac-utils-release-bot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b2c8be2d35f0b5a9b7cbe2d4714bd81adb5df3af",
          "message": "chore(main): release 3.2.1 (#355)\n\nCo-authored-by: stac-utils-release-bot[bot] <249776822+stac-utils-release-bot[bot]@users.noreply.github.com>\nCo-authored-by: Loïc Houpert <10154151+lhoupert@users.noreply.github.com>",
          "timestamp": "2026-11-12T12:06:20Z",
          "tree_id": "b9ced0435fff51b83eff3f910507c7b87ea80984",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/b2c8be2d35f0b5a9b7cbe2d4714bd81adb5df3af"
        },
        "date": 1794485410494,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 6.708952170948431,
            "unit": "iter/sec",
            "range": "stddev: 0.003630512880964503",
            "extra": "mean: 149.0545728333359 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 15.452122408987075,
            "unit": "iter/sec",
            "range": "stddev: 0.0023038586380470663",
            "extra": "mean: 64.71602887499728 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 22.05271161697376,
            "unit": "iter/sec",
            "range": "stddev: 0.001582161006904873",
            "extra": "mean: 45.34589747368344 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 39.226896244639626,
            "unit": "iter/sec",
            "range": "stddev: 0.0011026338040467307",
            "extra": "mean: 25.49271280000009 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 61.898915436165915,
            "unit": "iter/sec",
            "range": "stddev: 0.0004554456649500183",
            "extra": "mean: 16.15537191489669 msec\nrounds: 47"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 54.41453912345577,
            "unit": "iter/sec",
            "range": "stddev: 0.00037720722294072974",
            "extra": "mean: 18.37744132558394 msec\nrounds: 43"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 54.58171225539022,
            "unit": "iter/sec",
            "range": "stddev: 0.0003433893318696015",
            "extra": "mean: 18.321154809525876 msec\nrounds: 42"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9a2537969a75cb11493ec72fc22ce2aa4c12737",
          "message": "ci: install postgres and postgis (#357)",
          "timestamp": "2026-11-13T16:57:57+01:00",
          "tree_id": "37c96eacb2e2f3bc6effcb3631cdc1a6385eb93d",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/f9a2537969a75cb11493ec72fc22ce2aa4c12737"
        },
        "date": 1794585680983,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 6.640571897473371,
            "unit": "iter/sec",
            "range": "stddev: 0.005504908209007753",
            "extra": "mean: 150.58943950000506 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 15.390358609811232,
            "unit": "iter/sec",
            "range": "stddev: 0.0014272892999289204",
            "extra": "mean: 64.97574392857278 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 22.596013920338127,
            "unit": "iter/sec",
            "range": "stddev: 0.0018433815927645474",
            "extra": "mean: 44.255593199999055 msec\nrounds: 20"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 39.10156409494626,
            "unit": "iter/sec",
            "range": "stddev: 0.0008247310859407639",
            "extra": "mean: 25.57442453124903 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 56.69916882013975,
            "unit": "iter/sec",
            "range": "stddev: 0.0005770945019709149",
            "extra": "mean: 17.636942847825246 msec\nrounds: 46"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 49.16499080966976,
            "unit": "iter/sec",
            "range": "stddev: 0.0005786949678018785",
            "extra": "mean: 20.339676333333518 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 47.79121848884131,
            "unit": "iter/sec",
            "range": "stddev: 0.0017561138199536424",
            "extra": "mean: 20.924346179486683 msec\nrounds: 39"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "vincent.sarago@gmail.com",
            "name": "vincentsarago",
            "username": "vincentsarago"
          },
          "distinct": true,
          "id": "dcb7cc88b286711a972d36a9a6d49c216f521c27",
          "message": "ci: retry on fail for CURL",
          "timestamp": "2026-11-16T12:36:58+01:00",
          "tree_id": "47ec68d64ff5dcbec9d9eed8b61410d0d1e80ad6",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/dcb7cc88b286711a972d36a9a6d49c216f521c27"
        },
        "date": 1794829217707,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 7.408520469010872,
            "unit": "iter/sec",
            "range": "stddev: 0.003412547648101962",
            "extra": "mean: 134.97971749999257 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 17.19958319630802,
            "unit": "iter/sec",
            "range": "stddev: 0.0013089106728060055",
            "extra": "mean: 58.1409438000018 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 24.18265287612726,
            "unit": "iter/sec",
            "range": "stddev: 0.0008833232402595285",
            "extra": "mean: 41.35195609523819 msec\nrounds: 21"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 43.54869284672478,
            "unit": "iter/sec",
            "range": "stddev: 0.0009753455930085456",
            "extra": "mean: 22.962801742858932 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 64.01193020214939,
            "unit": "iter/sec",
            "range": "stddev: 0.0003120358759490998",
            "extra": "mean: 15.622087895834488 msec\nrounds: 48"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 58.670623039358645,
            "unit": "iter/sec",
            "range": "stddev: 0.00027728828099583683",
            "extra": "mean: 17.04430510869399 msec\nrounds: 46"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 57.52475966323165,
            "unit": "iter/sec",
            "range": "stddev: 0.00042956758158665536",
            "extra": "mean: 17.38381882609019 msec\nrounds: 46"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8e2f30363fb6ff1292380c9cbcc3415c643a5b05",
          "message": "fix(deps): bump the docker group with 2 updates (#359)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-16T12:39:30+01:00",
          "tree_id": "de1eab54bad7be4711958bb75628c4e303fee482",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/8e2f30363fb6ff1292380c9cbcc3415c643a5b05"
        },
        "date": 1794829359889,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.150654963105361,
            "unit": "iter/sec",
            "range": "stddev: 0.004363932149620032",
            "extra": "mean: 194.15006579999954 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.870001594259891,
            "unit": "iter/sec",
            "range": "stddev: 0.0008051413292018407",
            "extra": "mean: 84.24598700000016 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.871421632631105,
            "unit": "iter/sec",
            "range": "stddev: 0.0020926930336808243",
            "extra": "mean: 59.27182793333164 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 28.910530300002772,
            "unit": "iter/sec",
            "range": "stddev: 0.0010890781161304035",
            "extra": "mean: 34.58947275000016 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 42.74250827606145,
            "unit": "iter/sec",
            "range": "stddev: 0.001101485096757646",
            "extra": "mean: 23.395912882353333 msec\nrounds: 34"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 38.988417817935954,
            "unit": "iter/sec",
            "range": "stddev: 0.00043812717133923784",
            "extra": "mean: 25.648642750000672 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 39.0258849076607,
            "unit": "iter/sec",
            "range": "stddev: 0.0004454899433321684",
            "extra": "mean: 25.624018580644712 msec\nrounds: 31"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f938672b44e8904d1d30da4e44ec469c54684fa",
          "message": "fix(deps): bump soupsieve from 2.9.2 to 4.0 in the security group across 1 directory (#358)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-16T12:39:15+01:00",
          "tree_id": "25c9e30edb97effaaee4d0f2d587fe806303c083",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/2f938672b44e8904d1d30da4e44ec469c54684fa"
        },
        "date": 1794829370921,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 6.531412436227305,
            "unit": "iter/sec",
            "range": "stddev: 0.004067828650968332",
            "extra": "mean: 153.10623999999962 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 14.739481584790202,
            "unit": "iter/sec",
            "range": "stddev: 0.0012031226248962244",
            "extra": "mean: 67.84499130769352 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 20.828436414387646,
            "unit": "iter/sec",
            "range": "stddev: 0.0010285216333308686",
            "extra": "mean: 48.01128515385008 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 35.289477994079974,
            "unit": "iter/sec",
            "range": "stddev: 0.0007467094550609574",
            "extra": "mean: 28.337058433331208 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 49.468397267763,
            "unit": "iter/sec",
            "range": "stddev: 0.000819263247304796",
            "extra": "mean: 20.214926199997763 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 46.141871572260335,
            "unit": "iter/sec",
            "range": "stddev: 0.0005988308057207524",
            "extra": "mean: 21.672289526313495 msec\nrounds: 38"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 44.57448775673193,
            "unit": "iter/sec",
            "range": "stddev: 0.004243067334915561",
            "extra": "mean: 22.434357641024675 msec\nrounds: 39"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "10154151+lhoupert@users.noreply.github.com",
            "name": "Loïc Houpert",
            "username": "lhoupert"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "abbe06ce4b53c758e3edd9a024c76a29911f8522",
          "message": "test: run the test suite against pgstac 0.10.1 (#361)",
          "timestamp": "2026-11-18T10:24:22Z",
          "tree_id": "aadfbb82f031d44e765c8c5b579d5fd4b5016de1",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/abbe06ce4b53c758e3edd9a024c76a29911f8522"
        },
        "date": 1794997655862,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 9.022252008685932,
            "unit": "iter/sec",
            "range": "stddev: 0.0010444120435502506",
            "extra": "mean: 110.83707250000074 msec\nrounds: 8"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 20.934445030985763,
            "unit": "iter/sec",
            "range": "stddev: 0.0007462570553542693",
            "extra": "mean: 47.76816383333148 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 29.267947343112436,
            "unit": "iter/sec",
            "range": "stddev: 0.0018517108575270373",
            "extra": "mean: 34.16706980769281 msec\nrounds: 26"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 52.097138816704565,
            "unit": "iter/sec",
            "range": "stddev: 0.0005713206307909222",
            "extra": "mean: 19.19491209523693 msec\nrounds: 42"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 82.53220014421987,
            "unit": "iter/sec",
            "range": "stddev: 0.00017335730144196334",
            "extra": "mean: 12.116482999999544 msec\nrounds: 58"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 73.20767743075578,
            "unit": "iter/sec",
            "range": "stddev: 0.00019325163948258285",
            "extra": "mean: 13.659769509090903 msec\nrounds: 55"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 72.32884841695905,
            "unit": "iter/sec",
            "range": "stddev: 0.00031967007024550986",
            "extra": "mean: 13.825742036361921 msec\nrounds: 55"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "10154151+lhoupert@users.noreply.github.com",
            "name": "Loïc Houpert",
            "username": "lhoupert"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "20abd84b9cc4e6de513214e3b87c07ec540b866f",
          "message": "fix(docker): link psycopg to Wolfi's libpq instead of the binary wheel (#362)",
          "timestamp": "2026-11-18T21:41:19+01:00",
          "tree_id": "348ce6ff39e27784ee0721a04b849fd74bfab568",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/20abd84b9cc4e6de513214e3b87c07ec540b866f"
        },
        "date": 1795034771647,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.047839526096414,
            "unit": "iter/sec",
            "range": "stddev: 0.006085364267771674",
            "extra": "mean: 198.1045543999926 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.864992043703442,
            "unit": "iter/sec",
            "range": "stddev: 0.0018967968464915289",
            "extra": "mean: 84.2815567272701 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.29793768775697,
            "unit": "iter/sec",
            "range": "stddev: 0.0029630093381082007",
            "extra": "mean: 61.35745633333727 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 28.923238084521948,
            "unit": "iter/sec",
            "range": "stddev: 0.0006695470681224291",
            "extra": "mean: 34.574275434780674 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 43.811423177179776,
            "unit": "iter/sec",
            "range": "stddev: 0.00048005083318994866",
            "extra": "mean: 22.82509737142878 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 39.221384025324035,
            "unit": "iter/sec",
            "range": "stddev: 0.0009013612884537237",
            "extra": "mean: 25.496295575758648 msec\nrounds: 33"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 39.19327166165835,
            "unit": "iter/sec",
            "range": "stddev: 0.00042558363834620233",
            "extra": "mean: 25.51458343750035 msec\nrounds: 32"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "249776822+stac-utils-release-bot[bot]@users.noreply.github.com",
            "name": "stac-utils-release-bot[bot]",
            "username": "stac-utils-release-bot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cebdd0ef1df28f543458837a7aebc157b523f5bc",
          "message": "chore(main): release 3.2.2 (#360)\n\nCo-authored-by: stac-utils-release-bot[bot] <249776822+stac-utils-release-bot[bot]@users.noreply.github.com>\nCo-authored-by: vincentsarago <vincent.sarago@gmail.com>",
          "timestamp": "2026-11-19T22:37:25+01:00",
          "tree_id": "9aafea7d862c28099ecd48e8187f03316fb6b631",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/cebdd0ef1df28f543458837a7aebc157b523f5bc"
        },
        "date": 1795124651685,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 4.652160560129015,
            "unit": "iter/sec",
            "range": "stddev: 0.005794024409783501",
            "extra": "mean: 214.95388800000228 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.300349130726813,
            "unit": "iter/sec",
            "range": "stddev: 0.0018295577209675956",
            "extra": "mean: 88.4928411000061 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 17.08266775890692,
            "unit": "iter/sec",
            "range": "stddev: 0.0014339998062113382",
            "extra": "mean: 58.53886606666568 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 29.394417892753335,
            "unit": "iter/sec",
            "range": "stddev: 0.0008227048844316983",
            "extra": "mean: 34.02006474999908 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 43.84566824132536,
            "unit": "iter/sec",
            "range": "stddev: 0.0007823990518346247",
            "extra": "mean: 22.807270138888686 msec\nrounds: 36"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 38.17376835349102,
            "unit": "iter/sec",
            "range": "stddev: 0.0013286791018585335",
            "extra": "mean: 26.195999062496256 msec\nrounds: 32"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 39.76394862111623,
            "unit": "iter/sec",
            "range": "stddev: 0.0009133299812831192",
            "extra": "mean: 25.14840790909182 msec\nrounds: 33"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1a4d5703ba7f77712c0fbafe1888cd09dba3a6aa",
          "message": "fix(deps): bump the docker group with 2 updates (#363)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-24T11:08:29+01:00",
          "tree_id": "6bf4e5a5694bb57d7bfd6e9ef1fe464261019534",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/1a4d5703ba7f77712c0fbafe1888cd09dba3a6aa"
        },
        "date": 1795515217260,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.091413529647476,
            "unit": "iter/sec",
            "range": "stddev: 0.00561310892727081",
            "extra": "mean: 196.4091099999962 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 12.136327472414164,
            "unit": "iter/sec",
            "range": "stddev: 0.0016299666591283921",
            "extra": "mean: 82.39724927273073 msec\nrounds: 11"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.92460274631659,
            "unit": "iter/sec",
            "range": "stddev: 0.0012102486577783812",
            "extra": "mean: 59.08558180000038 msec\nrounds: 15"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 30.02210210344776,
            "unit": "iter/sec",
            "range": "stddev: 0.0009287367802417109",
            "extra": "mean: 33.3087935199967 msec\nrounds: 25"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 46.937849529068316,
            "unit": "iter/sec",
            "range": "stddev: 0.0005756936137392785",
            "extra": "mean: 21.30476811428496 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 40.90029428626334,
            "unit": "iter/sec",
            "range": "stddev: 0.000625814928470934",
            "extra": "mean: 24.44970182857235 msec\nrounds: 35"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 41.30181532148368,
            "unit": "iter/sec",
            "range": "stddev: 0.000507825856931943",
            "extra": "mean: 24.21201083333102 msec\nrounds: 24"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vincent.sarago@gmail.com",
            "name": "Vincent Sarago",
            "username": "vincentsarago"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "68fe992e7afda3798908fc766ab9d0362b3e83f7",
          "message": "fix(deps): update rio-tiler version (#366)",
          "timestamp": "2026-11-25T10:25:38+01:00",
          "tree_id": "7dfcc40502fc047a89e19c10ea3f1950259e683b",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/68fe992e7afda3798908fc766ab9d0362b3e83f7"
        },
        "date": 1795599000355,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 6.39146831221991,
            "unit": "iter/sec",
            "range": "stddev: 0.0009557944429859116",
            "extra": "mean: 156.4585711999996 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 14.910375658793445,
            "unit": "iter/sec",
            "range": "stddev: 0.0009530405981988854",
            "extra": "mean: 67.06739138461924 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 21.256000132530765,
            "unit": "iter/sec",
            "range": "stddev: 0.0010669222360883135",
            "extra": "mean: 47.04553978947208 msec\nrounds: 19"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 37.81786959385314,
            "unit": "iter/sec",
            "range": "stddev: 0.0006722254547611664",
            "extra": "mean: 26.44252599999812 msec\nrounds: 31"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 59.723667588434736,
            "unit": "iter/sec",
            "range": "stddev: 0.00023670622745024792",
            "extra": "mean: 16.74378082222208 msec\nrounds: 45"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 53.39043011015218,
            "unit": "iter/sec",
            "range": "stddev: 0.0003502011409415348",
            "extra": "mean: 18.729948380952454 msec\nrounds: 42"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 53.19110026368386,
            "unit": "iter/sec",
            "range": "stddev: 0.00038064189576053636",
            "extra": "mean: 18.80013752380957 msec\nrounds: 42"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "561315cf1d6a59da83bef5b2a3475b5f75779f13",
          "message": "fix(deps): bump the docker group with 2 updates (#369)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T12:43:12+01:00",
          "tree_id": "c28875d7f2264f846d7563800a1fab647de69a7d",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/561315cf1d6a59da83bef5b2a3475b5f75779f13"
        },
        "date": 1795607247108,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 8.129568091533267,
            "unit": "iter/sec",
            "range": "stddev: 0.002645565888473493",
            "extra": "mean: 123.0077648333463 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 19.07486567123023,
            "unit": "iter/sec",
            "range": "stddev: 0.000802587939455669",
            "extra": "mean: 52.425008764714676 msec\nrounds: 17"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 27.240747432004326,
            "unit": "iter/sec",
            "range": "stddev: 0.0010255837248809522",
            "extra": "mean: 36.709712260873225 msec\nrounds: 23"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 49.33238883420648,
            "unit": "iter/sec",
            "range": "stddev: 0.0009504797103440055",
            "extra": "mean: 20.270658357144303 msec\nrounds: 28"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 77.29681978803137,
            "unit": "iter/sec",
            "range": "stddev: 0.0003580961570347872",
            "extra": "mean: 12.93714285713524 msec\nrounds: 56"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 69.34557031324286,
            "unit": "iter/sec",
            "range": "stddev: 0.0003280459499336856",
            "extra": "mean: 14.420531772727102 msec\nrounds: 22"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 68.3342634414902,
            "unit": "iter/sec",
            "range": "stddev: 0.0003888291646753179",
            "extra": "mean: 14.633947153849537 msec\nrounds: 52"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f71a0ae74e0d598549eeaebb7e01fa6a23da93ab",
          "message": "chore(deps): bump the all group with 2 updates (#368)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T12:42:59+01:00",
          "tree_id": "eb3a399e526f2a99f0445facfdafa9ee00b095e3",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/f71a0ae74e0d598549eeaebb7e01fa6a23da93ab"
        },
        "date": 1795607255143,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 6.421264130895728,
            "unit": "iter/sec",
            "range": "stddev: 0.0014354441434993957",
            "extra": "mean: 155.7325753333411 msec\nrounds: 6"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 14.648848552500358,
            "unit": "iter/sec",
            "range": "stddev: 0.0011511562486614902",
            "extra": "mean: 68.26475107692431 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 19.93358715692723,
            "unit": "iter/sec",
            "range": "stddev: 0.0029913548563311417",
            "extra": "mean: 50.16658527777748 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 37.250491690042594,
            "unit": "iter/sec",
            "range": "stddev: 0.0007411149915747912",
            "extra": "mean: 26.845283233330026 msec\nrounds: 30"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 57.788714548837426,
            "unit": "iter/sec",
            "range": "stddev: 0.000710183484539864",
            "extra": "mean: 17.30441675000223 msec\nrounds: 44"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 51.83895291239464,
            "unit": "iter/sec",
            "range": "stddev: 0.0005353118283102616",
            "extra": "mean: 19.290513095238484 msec\nrounds: 42"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 51.22786303961712,
            "unit": "iter/sec",
            "range": "stddev: 0.0010096220598096097",
            "extra": "mean: 19.520626875000602 msec\nrounds: 40"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fff2501a86a78408acc626014ce3f55696643b14",
          "message": "fix(deps): bump filelock from 4.2.4 to 4.3.0 (#371)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-07T09:29:56+01:00",
          "tree_id": "5c523b95c26f929a9f4f1066a0bb8641fa4b20ad",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/fff2501a86a78408acc626014ce3f55696643b14"
        },
        "date": 1796632458448,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 5.055750504003074,
            "unit": "iter/sec",
            "range": "stddev: 0.003369168374352488",
            "extra": "mean: 197.79457059999572 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 11.559429935338978,
            "unit": "iter/sec",
            "range": "stddev: 0.0011646680442405728",
            "extra": "mean: 86.50945639999463 msec\nrounds: 10"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 16.56167142697184,
            "unit": "iter/sec",
            "range": "stddev: 0.0013832304930639359",
            "extra": "mean: 60.38037914285813 msec\nrounds: 14"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 29.16644438393149,
            "unit": "iter/sec",
            "range": "stddev: 0.0010314885275967242",
            "extra": "mean: 34.285975583329055 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 45.72338969114621,
            "unit": "iter/sec",
            "range": "stddev: 0.00024177076929843532",
            "extra": "mean: 21.87064447222377 msec\nrounds: 36"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 40.43034069336464,
            "unit": "iter/sec",
            "range": "stddev: 0.0007365629489528379",
            "extra": "mean: 24.73389990908779 msec\nrounds: 33"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 40.606030746010866,
            "unit": "iter/sec",
            "range": "stddev: 0.00033237396720972617",
            "extra": "mean: 24.626883781253106 msec\nrounds: 32"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "28bb38d9542134025b27d4f136b67e986f2a0a21",
          "message": "fix(deps): bump the docker group across 1 directory with 2 updates (#372)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-07T09:30:07+01:00",
          "tree_id": "688459688b30a69bbf2fd04df34df82ea0b52bd5",
          "url": "https://github.com/stac-utils/titiler-pgstac/commit/28bb38d9542134025b27d4f136b67e986f2a0a21"
        },
        "date": 1796632465809,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[0/0/0]",
            "value": 6.148829533835963,
            "unit": "iter/sec",
            "range": "stddev: 0.0013899329161766985",
            "extra": "mean: 162.6325781999924 msec\nrounds: 5"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[1/1/1]",
            "value": 14.018386792171073,
            "unit": "iter/sec",
            "range": "stddev: 0.0013976218798281508",
            "extra": "mean: 71.33488430769191 msec\nrounds: 13"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[2/2/1]",
            "value": 20.196865105209376,
            "unit": "iter/sec",
            "range": "stddev: 0.0020776537953375654",
            "extra": "mean: 49.51263449999822 msec\nrounds: 18"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[3/5/0]",
            "value": 34.43474041927643,
            "unit": "iter/sec",
            "range": "stddev: 0.0008190940128753465",
            "extra": "mean: 29.040439620686207 msec\nrounds: 29"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[4/5/9]",
            "value": 56.82742070430583,
            "unit": "iter/sec",
            "range": "stddev: 0.00045936199729471706",
            "extra": "mean: 17.597138627905906 msec\nrounds: 43"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[5/16/5]",
            "value": 48.724579815723224,
            "unit": "iter/sec",
            "range": "stddev: 0.0010819782259381735",
            "extra": "mean: 20.523522291664875 msec\nrounds: 24"
          },
          {
            "name": "benchmark/benchmarks.py::test_benchmark_tile[6/43/31]",
            "value": 49.51435708696727,
            "unit": "iter/sec",
            "range": "stddev: 0.0014605589446963765",
            "extra": "mean: 20.19616246341631 msec\nrounds: 41"
          }
        ]
      }
    ]
  }
}