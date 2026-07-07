window.BENCHMARK_DATA = {
  "generated_for": "Pulpie vs Qwen extraction benchmark public page",
  "hardware": "Mac Studio with 64GB unified memory",
  "models": {
    "pulpie": "pulpie-orange-small via PyTorch MPS",
    "qwen": "qwen3.6:35b-a3b via Ollama, think=false",
    "qwen_contexts": "32k live run; 128k rerun for CNA"
  },
  "findings": [
    "Controlled multilingual HTML: Qwen was exact on all 10 cases; Pulpie was exact on 8/10 and leaked boilerplate on Thai and Hindi.",
    "Rendered live pages: Pulpie was roughly 25.5x faster and more reliable overall; Qwen produced cleaner markdown on several pages but failed badly on CNA at 32k and corrupted Thai text.",
    "CNA at 128k: Qwen saw 57,316 prompt tokens and produced a full extraction, but the steady-state run still took 204.83s with only 0.129s of load time.",
    "Public build note: full live article bodies are not republished. Live cases include short samples plus structural diagnostics generated from the real artifacts; synthetic cases are included in full."
  ],
  "summaries": {
    "synthetic": {
      "case_count": 10,
      "pulpie_avg_f1": 0.9869,
      "qwen_avg_f1": 1.0,
      "pulpie_avg_seconds": 0.145,
      "qwen_avg_seconds": 3.271,
      "speedup": 22.53,
      "verdict": "Qwen was exact on all controlled cases; Pulpie was much faster and exact on 8/10."
    },
    "live": {
      "case_count": 7,
      "pulpie_avg_seconds": 3.181,
      "qwen_32k_avg_seconds": 81.263,
      "speedup": 25.55,
      "verdict": "Pulpie narrowly won the live-page review because Qwen 32k had severe CNA and Thai failures; Qwen was cleaner on several pages when it worked."
    }
  },
  "datasets": {
    "synthetic": [
      {
        "id": "en_ev",
        "language": "English",
        "title": "Singapore pilots curbside chargers for electric vans",
        "note": "Both outputs matched the gold extraction.",
        "metrics": {
          "pulpie": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 0.219,
            "blocks_kept": 4,
            "blocks_dropped": 4
          },
          "qwen": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 2.552,
            "prompt_eval_count": 439,
            "eval_count": 73
          }
        },
        "artifacts": {
          "input_html": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Singapore pilots curbside chargers for electric vans</title>\n  <style>.ad { color: red; }</style>\n  <script>window.analytics = true;</script>\n</head>\n<body>\n  <header>\n    <nav>Home | World | Markets | Sports | Subscribe to our daily newsletter</nav>\n  </header>\n  <aside class=\"ad\">Trending now</aside>\n  <main>\n    <article>\n      <h1>Singapore pilots curbside chargers for electric vans</h1>\n      <p>Singapore will test curbside charging points for electric delivery vans in three industrial estates from August.</p>\n<p>The pilot will measure queue times, overnight utilisation, and whether smaller firms can share charging access without owning depots.</p>\n<p>Officials said the trial is meant to support neighbourhood logistics rather than private-car commuting.</p>\n    </article>\n  </main>\n  <section aria-label=\"related\">\n    <h2>Download our app</h2>\n    <ul><li>Subscribe to our daily newsletter</li><li>Trending now</li><li>Cookie preferences</li><li>Download our app</li></ul>\n  </section>\n  <footer>Cookie preferences · Download our app</footer>\n</body>\n</html>",
          "gold": "# Singapore pilots curbside chargers for electric vans\n\nSingapore will test curbside charging points for electric delivery vans in three industrial estates from August.\n\nThe pilot will measure queue times, overnight utilisation, and whether smaller firms can share charging access without owning depots.\n\nOfficials said the trial is meant to support neighbourhood logistics rather than private-car commuting.\n",
          "pulpie": "# Singapore pilots curbside chargers for electric vans\n\nSingapore will test curbside charging points for electric delivery vans in three industrial estates from August.\n\nThe pilot will measure queue times, overnight utilisation, and whether smaller firms can share charging access without owning depots.\n\nOfficials said the trial is meant to support neighbourhood logistics rather than private-car commuting.\n",
          "qwen": "# Singapore pilots curbside chargers for electric vans\n\nSingapore will test curbside charging points for electric delivery vans in three industrial estates from August.\n\nThe pilot will measure queue times, overnight utilisation, and whether smaller firms can share charging access without owning depots.\n\nOfficials said the trial is meant to support neighbourhood logistics rather than private-car commuting.\n"
        }
      },
      {
        "id": "zh_tw_water",
        "language": "Chinese Traditional",
        "title": "台南啟動再生水管線測試",
        "note": "Both outputs matched the gold extraction.",
        "metrics": {
          "pulpie": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 0.137,
            "blocks_kept": 4,
            "blocks_dropped": 4
          },
          "qwen": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 2.703,
            "prompt_eval_count": 432,
            "eval_count": 78
          }
        },
        "artifacts": {
          "input_html": "<!doctype html>\n<html lang=\"zh\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>台南啟動再生水管線測試</title>\n  <style>.ad { color: red; }</style>\n  <script>window.analytics = true;</script>\n</head>\n<body>\n  <header>\n    <nav>Home | World | Markets | Sports | 熱門新聞</nav>\n  </header>\n  <aside class=\"ad\">訂閱電子報</aside>\n  <main>\n    <article>\n      <h1>台南啟動再生水管線測試</h1>\n      <p>台南市政府表示，新的再生水管線本週開始進行壓力測試，預計供應南科部分廠區。</p>\n<p>工程團隊會在夜間分段檢查閥門與感測器，避免影響既有民生用水。</p>\n<p>市府說，測試完成後每日可提供三萬噸工業用水，降低枯水期調度壓力。</p>\n    </article>\n  </main>\n  <section aria-label=\"related\">\n    <h2>更多推薦文章</h2>\n    <ul><li>熱門新聞</li><li>訂閱電子報</li><li>隱私權政策</li><li>更多推薦文章</li></ul>\n  </section>\n  <footer>隱私權政策 · 更多推薦文章</footer>\n</body>\n</html>",
          "gold": "# 台南啟動再生水管線測試\n\n台南市政府表示，新的再生水管線本週開始進行壓力測試，預計供應南科部分廠區。\n\n工程團隊會在夜間分段檢查閥門與感測器，避免影響既有民生用水。\n\n市府說，測試完成後每日可提供三萬噸工業用水，降低枯水期調度壓力。\n",
          "pulpie": "# 台南啟動再生水管線測試\n\n台南市政府表示，新的再生水管線本週開始進行壓力測試，預計供應南科部分廠區。\n\n工程團隊會在夜間分段檢查閥門與感測器，避免影響既有民生用水。\n\n市府說，測試完成後每日可提供三萬噸工業用水，降低枯水期調度壓力。\n",
          "qwen": "# 台南啟動再生水管線測試\n\n台南市政府表示，新的再生水管線本週開始進行壓力測試，預計供應南科部分廠區。\n\n工程團隊會在夜間分段檢查閥門與感測器，避免影響既有民生用水。\n\n市府說，測試完成後每日可提供三萬噸工業用水，降低枯水期調度壓力。\n"
        }
      },
      {
        "id": "ja_transit",
        "language": "Japanese",
        "title": "京都市が夜間バスの実証運行を拡大",
        "note": "Both outputs matched the gold extraction.",
        "metrics": {
          "pulpie": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 0.108,
            "blocks_kept": 4,
            "blocks_dropped": 4
          },
          "qwen": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 2.788,
            "prompt_eval_count": 440,
            "eval_count": 83
          }
        },
        "artifacts": {
          "input_html": "<!doctype html>\n<html lang=\"ja\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>京都市が夜間バスの実証運行を拡大</title>\n  <style>.ad { color: red; }</style>\n  <script>window.analytics = true;</script>\n</head>\n<body>\n  <header>\n    <nav>Home | World | Markets | Sports | おすすめ記事</nav>\n  </header>\n  <aside class=\"ad\">広告</aside>\n  <main>\n    <article>\n      <h1>京都市が夜間バスの実証運行を拡大</h1>\n      <p>京都市は観光地と主要駅を結ぶ夜間バスの実証運行を来月から五路線に拡大する。</p>\n<p>市は混雑する昼間の移動を分散させ、宿泊客が公共交通を使いやすくする狙いだ。</p>\n<p>運賃や停留所の配置は三か月間の利用データを見て見直す。</p>\n    </article>\n  </main>\n  <section aria-label=\"related\">\n    <h2>メールマガジン登録</h2>\n    <ul><li>おすすめ記事</li><li>広告</li><li>ログイン</li><li>メールマガジン登録</li></ul>\n  </section>\n  <footer>ログイン · メールマガジン登録</footer>\n</body>\n</html>",
          "gold": "# 京都市が夜間バスの実証運行を拡大\n\n京都市は観光地と主要駅を結ぶ夜間バスの実証運行を来月から五路線に拡大する。\n\n市は混雑する昼間の移動を分散させ、宿泊客が公共交通を使いやすくする狙いだ。\n\n運賃や停留所の配置は三か月間の利用データを見て見直す。\n",
          "pulpie": "# 京都市が夜間バスの実証運行を拡大\n\n京都市は観光地と主要駅を結ぶ夜間バスの実証運行を来月から五路線に拡大する。\n\n市は混雑する昼間の移動を分散させ、宿泊客が公共交通を使いやすくする狙いだ。\n\n運賃や停留所の配置は三か月間の利用データを見て見直す。\n",
          "qwen": "# 京都市が夜間バスの実証運行を拡大\n\n京都市は観光地と主要駅を結ぶ夜間バスの実証運行を来月から五路線に拡大する。\n\n市は混雑する昼間の移動を分散させ、宿泊客が公共交通を使いやすくする狙いだ。\n\n運賃や停留所の配置は三か月間の利用データを見て見直す。\n"
        }
      },
      {
        "id": "ko_chips",
        "language": "Korean",
        "title": "부산항에 저전력 물류 센서망 구축",
        "note": "Both outputs matched the gold extraction.",
        "metrics": {
          "pulpie": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 0.097,
            "blocks_kept": 4,
            "blocks_dropped": 4
          },
          "qwen": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 2.924,
            "prompt_eval_count": 449,
            "eval_count": 87
          }
        },
        "artifacts": {
          "input_html": "<!doctype html>\n<html lang=\"ko\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>부산항에 저전력 물류 센서망 구축</title>\n  <style>.ad { color: red; }</style>\n  <script>window.analytics = true;</script>\n</head>\n<body>\n  <header>\n    <nav>Home | World | Markets | Sports | 많이 본 뉴스</nav>\n  </header>\n  <aside class=\"ad\">광고 문의</aside>\n  <main>\n    <article>\n      <h1>부산항에 저전력 물류 센서망 구축</h1>\n      <p>부산항만공사는 냉장 컨테이너의 온도와 위치를 추적하는 저전력 센서망을 새로 구축한다고 밝혔다.</p>\n<p>센서는 배터리 교체 없이 최대 5년 동안 작동하며 이상 온도가 감지되면 운영센터로 알림을 보낸다.</p>\n<p>공사는 시범 운영 결과를 바탕으로 내년부터 모든 신선식품 구역으로 확대할 계획이다.</p>\n    </article>\n  </main>\n  <section aria-label=\"related\">\n    <h2>앱 다운로드</h2>\n    <ul><li>많이 본 뉴스</li><li>광고 문의</li><li>개인정보 처리방침</li><li>앱 다운로드</li></ul>\n  </section>\n  <footer>개인정보 처리방침 · 앱 다운로드</footer>\n</body>\n</html>",
          "gold": "# 부산항에 저전력 물류 센서망 구축\n\n부산항만공사는 냉장 컨테이너의 온도와 위치를 추적하는 저전력 센서망을 새로 구축한다고 밝혔다.\n\n센서는 배터리 교체 없이 최대 5년 동안 작동하며 이상 온도가 감지되면 운영센터로 알림을 보낸다.\n\n공사는 시범 운영 결과를 바탕으로 내년부터 모든 신선식품 구역으로 확대할 계획이다.\n",
          "pulpie": "# 부산항에 저전력 물류 센서망 구축\n\n부산항만공사는 냉장 컨테이너의 온도와 위치를 추적하는 저전력 센서망을 새로 구축한다고 밝혔다.\n\n센서는 배터리 교체 없이 최대 5년 동안 작동하며 이상 온도가 감지되면 운영센터로 알림을 보낸다.\n\n공사는 시범 운영 결과를 바탕으로 내년부터 모든 신선식품 구역으로 확대할 계획이다.\n",
          "qwen": "# 부산항에 저전력 물류 센서망 구축\n\n부산항만공사는 냉장 컨테이너의 온도와 위치를 추적하는 저전력 센서망을 새로 구축한다고 밝혔다.\n\n센서는 배터리 교체 없이 최대 5년 동안 작동하며 이상 온도가 감지되면 운영센터로 알림을 보낸다.\n\n공사는 시범 운영 결과를 바탕으로 내년부터 모든 신선식품 구역으로 확대할 계획이다.\n"
        }
      },
      {
        "id": "id_flood",
        "language": "Indonesian",
        "title": "Jakarta memasang pompa portabel di kawasan rawan banjir",
        "note": "Both outputs matched the gold extraction.",
        "metrics": {
          "pulpie": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 0.101,
            "blocks_kept": 4,
            "blocks_dropped": 4
          },
          "qwen": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 2.64,
            "prompt_eval_count": 438,
            "eval_count": 77
          }
        },
        "artifacts": {
          "input_html": "<!doctype html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Jakarta memasang pompa portabel di kawasan rawan banjir</title>\n  <style>.ad { color: red; }</style>\n  <script>window.analytics = true;</script>\n</head>\n<body>\n  <header>\n    <nav>Home | World | Markets | Sports | Baca juga</nav>\n  </header>\n  <aside class=\"ad\">Iklan</aside>\n  <main>\n    <article>\n      <h1>Jakarta memasang pompa portabel di kawasan rawan banjir</h1>\n      <p>Pemerintah Provinsi DKI Jakarta mulai memasang pompa portabel tambahan di lima kelurahan yang sering tergenang.</p>\n<p>Petugas akan memantau tinggi air melalui sensor jalan dan mengirim pompa ketika hujan lebat berlangsung lebih dari satu jam.</p>\n<p>Program ini diprioritaskan untuk akses sekolah, puskesmas, dan halte angkutan umum.</p>\n    </article>\n  </main>\n  <section aria-label=\"related\">\n    <h2>Kebijakan privasi</h2>\n    <ul><li>Baca juga</li><li>Iklan</li><li>Berlangganan newsletter</li><li>Kebijakan privasi</li></ul>\n  </section>\n  <footer>Berlangganan newsletter · Kebijakan privasi</footer>\n</body>\n</html>",
          "gold": "# Jakarta memasang pompa portabel di kawasan rawan banjir\n\nPemerintah Provinsi DKI Jakarta mulai memasang pompa portabel tambahan di lima kelurahan yang sering tergenang.\n\nPetugas akan memantau tinggi air melalui sensor jalan dan mengirim pompa ketika hujan lebat berlangsung lebih dari satu jam.\n\nProgram ini diprioritaskan untuk akses sekolah, puskesmas, dan halte angkutan umum.\n",
          "pulpie": "# Jakarta memasang pompa portabel di kawasan rawan banjir\n\nPemerintah Provinsi DKI Jakarta mulai memasang pompa portabel tambahan di lima kelurahan yang sering tergenang.\n\nPetugas akan memantau tinggi air melalui sensor jalan dan mengirim pompa ketika hujan lebat berlangsung lebih dari satu jam.\n\nProgram ini diprioritaskan untuk akses sekolah, puskesmas, dan halte angkutan umum.\n",
          "qwen": "# Jakarta memasang pompa portabel di kawasan rawan banjir\n\nPemerintah Provinsi DKI Jakarta mulai memasang pompa portabel tambahan di lima kelurahan yang sering tergenang.\n\nPetugas akan memantau tinggi air melalui sensor jalan dan mengirim pompa ketika hujan lebat berlangsung lebih dari satu jam.\n\nProgram ini diprioritaskan untuk akses sekolah, puskesmas, dan halte angkutan umum.\n"
        }
      },
      {
        "id": "vi_fishery",
        "language": "Vietnamese",
        "title": "Đà Nẵng thử nghiệm cảng cá dùng nhật ký điện tử",
        "note": "Both outputs matched the gold extraction.",
        "metrics": {
          "pulpie": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 0.16,
            "blocks_kept": 4,
            "blocks_dropped": 4
          },
          "qwen": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 2.953,
            "prompt_eval_count": 459,
            "eval_count": 88
          }
        },
        "artifacts": {
          "input_html": "<!doctype html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Đà Nẵng thử nghiệm cảng cá dùng nhật ký điện tử</title>\n  <style>.ad { color: red; }</style>\n  <script>window.analytics = true;</script>\n</head>\n<body>\n  <header>\n    <nav>Home | World | Markets | Sports | Tin mới nhất</nav>\n  </header>\n  <aside class=\"ad\">Quảng cáo</aside>\n  <main>\n    <article>\n      <h1>Đà Nẵng thử nghiệm cảng cá dùng nhật ký điện tử</h1>\n      <p>Đà Nẵng bắt đầu thử nghiệm hệ thống nhật ký điện tử cho tàu cá cập cảng Thọ Quang.</p>\n<p>Thuyền trưởng có thể khai báo sản lượng, vùng đánh bắt và thời gian cập bến bằng điện thoại trước khi vào cảng.</p>\n<p>Cơ quan quản lý kỳ vọng dữ liệu này giúp truy xuất nguồn gốc hải sản và giảm thời gian kiểm tra giấy tờ.</p>\n    </article>\n  </main>\n  <section aria-label=\"related\">\n    <h2>Chính sách bảo mật</h2>\n    <ul><li>Tin mới nhất</li><li>Quảng cáo</li><li>Đăng ký nhận tin</li><li>Chính sách bảo mật</li></ul>\n  </section>\n  <footer>Đăng ký nhận tin · Chính sách bảo mật</footer>\n</body>\n</html>",
          "gold": "# Đà Nẵng thử nghiệm cảng cá dùng nhật ký điện tử\n\nĐà Nẵng bắt đầu thử nghiệm hệ thống nhật ký điện tử cho tàu cá cập cảng Thọ Quang.\n\nThuyền trưởng có thể khai báo sản lượng, vùng đánh bắt và thời gian cập bến bằng điện thoại trước khi vào cảng.\n\nCơ quan quản lý kỳ vọng dữ liệu này giúp truy xuất nguồn gốc hải sản và giảm thời gian kiểm tra giấy tờ.\n",
          "pulpie": "# Đà Nẵng thử nghiệm cảng cá dùng nhật ký điện tử\n\nĐà Nẵng bắt đầu thử nghiệm hệ thống nhật ký điện tử cho tàu cá cập cảng Thọ Quang.\n\nThuyền trưởng có thể khai báo sản lượng, vùng đánh bắt và thời gian cập bến bằng điện thoại trước khi vào cảng.\n\nCơ quan quản lý kỳ vọng dữ liệu này giúp truy xuất nguồn gốc hải sản và giảm thời gian kiểm tra giấy tờ.\n",
          "qwen": "# Đà Nẵng thử nghiệm cảng cá dùng nhật ký điện tử\n\nĐà Nẵng bắt đầu thử nghiệm hệ thống nhật ký điện tử cho tàu cá cập cảng Thọ Quang.\n\nThuyền trưởng có thể khai báo sản lượng, vùng đánh bắt và thời gian cập bến bằng điện thoại trước khi vào cảng.\n\nCơ quan quản lý kỳ vọng dữ liệu này giúp truy xuất nguồn gốc hải sản và giảm thời gian kiểm tra giấy tờ.\n"
        }
      },
      {
        "id": "th_health",
        "language": "Thai",
        "title": "เชียงใหม่เปิดคลินิกเคลื่อนที่สำหรับผู้สูงอายุในพื้นที่ห่างไกล",
        "note": "Pulpie kept a related/privacy section; Qwen matched the gold extraction.",
        "metrics": {
          "pulpie": {
            "char_f1": 0.891,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 1.0,
            "length_ratio": 1.245,
            "wall_seconds": 0.173,
            "blocks_kept": 6,
            "blocks_dropped": 2
          },
          "qwen": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 4.84,
            "prompt_eval_count": 567,
            "eval_count": 153
          }
        },
        "artifacts": {
          "input_html": "<!doctype html>\n<html lang=\"th\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>เชียงใหม่เปิดคลินิกเคลื่อนที่สำหรับผู้สูงอายุในพื้นที่ห่างไกล</title>\n  <style>.ad { color: red; }</style>\n  <script>window.analytics = true;</script>\n</head>\n<body>\n  <header>\n    <nav>Home | World | Markets | Sports | ข่าวยอดนิยม</nav>\n  </header>\n  <aside class=\"ad\">โฆษณา</aside>\n  <main>\n    <article>\n      <h1>เชียงใหม่เปิดคลินิกเคลื่อนที่สำหรับผู้สูงอายุในพื้นที่ห่างไกล</h1>\n      <p>จังหวัดเชียงใหม่เริ่มให้บริการคลินิกเคลื่อนที่สำหรับผู้สูงอายุในอำเภอห่างไกลสัปดาห์ละสองครั้ง</p>\n<p>ทีมแพทย์จะตรวจโรคเรื้อรัง จ่ายยาเดิม และส่งต่อผู้ป่วยที่ต้องพบแพทย์เฉพาะทาง</p>\n<p>โครงการนี้ตั้งเป้าลดค่าเดินทางของครอบครัวและลดความแออัดในโรงพยาบาลอำเภอ</p>\n    </article>\n  </main>\n  <section aria-label=\"related\">\n    <h2>นโยบายความเป็นส่วนตัว</h2>\n    <ul><li>ข่าวยอดนิยม</li><li>โฆษณา</li><li>สมัครรับข่าวสาร</li><li>นโยบายความเป็นส่วนตัว</li></ul>\n  </section>\n  <footer>สมัครรับข่าวสาร · นโยบายความเป็นส่วนตัว</footer>\n</body>\n</html>",
          "gold": "# เชียงใหม่เปิดคลินิกเคลื่อนที่สำหรับผู้สูงอายุในพื้นที่ห่างไกล\n\nจังหวัดเชียงใหม่เริ่มให้บริการคลินิกเคลื่อนที่สำหรับผู้สูงอายุในอำเภอห่างไกลสัปดาห์ละสองครั้ง\n\nทีมแพทย์จะตรวจโรคเรื้อรัง จ่ายยาเดิม และส่งต่อผู้ป่วยที่ต้องพบแพทย์เฉพาะทาง\n\nโครงการนี้ตั้งเป้าลดค่าเดินทางของครอบครัวและลดความแออัดในโรงพยาบาลอำเภอ\n",
          "pulpie": "# เชียงใหม่เปิดคลินิกเคลื่อนที่สำหรับผู้สูงอายุในพื้นที่ห่างไกล\n\nจังหวัดเชียงใหม่เริ่มให้บริการคลินิกเคลื่อนที่สำหรับผู้สูงอายุในอำเภอห่างไกลสัปดาห์ละสองครั้ง\n\nทีมแพทย์จะตรวจโรคเรื้อรัง จ่ายยาเดิม และส่งต่อผู้ป่วยที่ต้องพบแพทย์เฉพาะทาง\n\nโครงการนี้ตั้งเป้าลดค่าเดินทางของครอบครัวและลดความแออัดในโรงพยาบาลอำเภอ\n\n## นโยบายความเป็นส่วนตัว\n\n  * ข่าวยอดนิยม\n  * โฆษณา\n  * สมัครรับข่าวสาร\n  * นโยบายความเป็นส่วนตัว\n",
          "qwen": "# เชียงใหม่เปิดคลินิกเคลื่อนที่สำหรับผู้สูงอายุในพื้นที่ห่างไกล\n\nจังหวัดเชียงใหม่เริ่มให้บริการคลินิกเคลื่อนที่สำหรับผู้สูงอายุในอำเภอห่างไกลสัปดาห์ละสองครั้ง\n\nทีมแพทย์จะตรวจโรคเรื้อรัง จ่ายยาเดิม และส่งต่อผู้ป่วยที่ต้องพบแพทย์เฉพาะทาง\n\nโครงการนี้ตั้งเป้าลดค่าเดินทางของครอบครัวและลดความแออัดในโรงพยาบาลอำเภอ\n"
        }
      },
      {
        "id": "ms_mangrove",
        "language": "Malay",
        "title": "Sabah perluas program pemulihan bakau komuniti",
        "note": "Both outputs matched the gold extraction.",
        "metrics": {
          "pulpie": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 0.11,
            "blocks_kept": 4,
            "blocks_dropped": 4
          },
          "qwen": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 2.681,
            "prompt_eval_count": 442,
            "eval_count": 79
          }
        },
        "artifacts": {
          "input_html": "<!doctype html>\n<html lang=\"ms\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Sabah perluas program pemulihan bakau komuniti</title>\n  <style>.ad { color: red; }</style>\n  <script>window.analytics = true;</script>\n</head>\n<body>\n  <header>\n    <nav>Home | World | Markets | Sports | Berita popular</nav>\n  </header>\n  <aside class=\"ad\">Iklan tajaan</aside>\n  <main>\n    <article>\n      <h1>Sabah perluas program pemulihan bakau komuniti</h1>\n      <p>Sabah akan memperluas program pemulihan hutan bakau yang dikendalikan komuniti pesisir di tiga daerah baharu.</p>\n<p>Penduduk kampung akan memantau anak pokok, merekod kadar hidup, dan melaporkan kawasan yang terhakis selepas ribut.</p>\n<p>Kerajaan negeri berkata program itu membantu perlindungan pantai sambil memberi pendapatan tambahan kepada nelayan.</p>\n    </article>\n  </main>\n  <section aria-label=\"related\">\n    <h2>Dasar privasi</h2>\n    <ul><li>Berita popular</li><li>Iklan tajaan</li><li>Langgan buletin</li><li>Dasar privasi</li></ul>\n  </section>\n  <footer>Langgan buletin · Dasar privasi</footer>\n</body>\n</html>",
          "gold": "# Sabah perluas program pemulihan bakau komuniti\n\nSabah akan memperluas program pemulihan hutan bakau yang dikendalikan komuniti pesisir di tiga daerah baharu.\n\nPenduduk kampung akan memantau anak pokok, merekod kadar hidup, dan melaporkan kawasan yang terhakis selepas ribut.\n\nKerajaan negeri berkata program itu membantu perlindungan pantai sambil memberi pendapatan tambahan kepada nelayan.\n",
          "pulpie": "# Sabah perluas program pemulihan bakau komuniti\n\nSabah akan memperluas program pemulihan hutan bakau yang dikendalikan komuniti pesisir di tiga daerah baharu.\n\nPenduduk kampung akan memantau anak pokok, merekod kadar hidup, dan melaporkan kawasan yang terhakis selepas ribut.\n\nKerajaan negeri berkata program itu membantu perlindungan pantai sambil memberi pendapatan tambahan kepada nelayan.\n",
          "qwen": "# Sabah perluas program pemulihan bakau komuniti\n\nSabah akan memperluas program pemulihan hutan bakau yang dikendalikan komuniti pesisir di tiga daerah baharu.\n\nPenduduk kampung akan memantau anak pokok, merekod kadar hidup, dan melaporkan kawasan yang terhakis selepas ribut.\n\nKerajaan negeri berkata program itu membantu perlindungan pantai sambil memberi pendapatan tambahan kepada nelayan.\n"
        }
      },
      {
        "id": "tl_rail",
        "language": "Tagalog",
        "title": "Bagong iskedyul ng tren susubukan sa Metro Manila",
        "note": "Both outputs matched the gold extraction.",
        "metrics": {
          "pulpie": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 0.114,
            "blocks_kept": 4,
            "blocks_dropped": 4
          },
          "qwen": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 3.915,
            "prompt_eval_count": 502,
            "eval_count": 124
          }
        },
        "artifacts": {
          "input_html": "<!doctype html>\n<html lang=\"tl\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Bagong iskedyul ng tren susubukan sa Metro Manila</title>\n  <style>.ad { color: red; }</style>\n  <script>window.analytics = true;</script>\n</head>\n<body>\n  <header>\n    <nav>Home | World | Markets | Sports | Pinakabagong balita</nav>\n  </header>\n  <aside class=\"ad\">Anunsiyo</aside>\n  <main>\n    <article>\n      <h1>Bagong iskedyul ng tren susubukan sa Metro Manila</h1>\n      <p>Susubukan ng mga operator ng tren sa Metro Manila ang bagong iskedyul tuwing gabi upang bawasan ang siksikan sa oras ng uwi.</p>\n<p>Magdaragdag ng biyahe sa pagitan ng 8 ng gabi at 10 ng gabi habang kinokolekta ang datos sa dami ng pasahero.</p>\n<p>Ayon sa pamunuan, pansamantala muna ang pagbabago at susuriin matapos ang anim na linggo.</p>\n    </article>\n  </main>\n  <section aria-label=\"related\">\n    <h2>Patakaran sa privacy</h2>\n    <ul><li>Pinakabagong balita</li><li>Anunsiyo</li><li>Mag-subscribe</li><li>Patakaran sa privacy</li></ul>\n  </section>\n  <footer>Mag-subscribe · Patakaran sa privacy</footer>\n</body>\n</html>",
          "gold": "# Bagong iskedyul ng tren susubukan sa Metro Manila\n\nSusubukan ng mga operator ng tren sa Metro Manila ang bagong iskedyul tuwing gabi upang bawasan ang siksikan sa oras ng uwi.\n\nMagdaragdag ng biyahe sa pagitan ng 8 ng gabi at 10 ng gabi habang kinokolekta ang datos sa dami ng pasahero.\n\nAyon sa pamunuan, pansamantala muna ang pagbabago at susuriin matapos ang anim na linggo.\n",
          "pulpie": "# Bagong iskedyul ng tren susubukan sa Metro Manila\n\nSusubukan ng mga operator ng tren sa Metro Manila ang bagong iskedyul tuwing gabi upang bawasan ang siksikan sa oras ng uwi.\n\nMagdaragdag ng biyahe sa pagitan ng 8 ng gabi at 10 ng gabi habang kinokolekta ang datos sa dami ng pasahero.\n\nAyon sa pamunuan, pansamantala muna ang pagbabago at susuriin matapos ang anim na linggo.\n",
          "qwen": "# Bagong iskedyul ng tren susubukan sa Metro Manila\n\nSusubukan ng mga operator ng tren sa Metro Manila ang bagong iskedyul tuwing gabi upang bawasan ang siksikan sa oras ng uwi.\n\nMagdaragdag ng biyahe sa pagitan ng 8 ng gabi at 10 ng gabi habang kinokolekta ang datos sa dami ng pasahero.\n\nAyon sa pamunuan, pansamantala muna ang pagbabago at susuriin matapos ang anim na linggo.\n"
        }
      },
      {
        "id": "hi_solar",
        "language": "Hindi",
        "title": "राजस्थान के गांवों में सौर माइक्रोग्रिड का परीक्षण शुरू",
        "note": "Pulpie kept one privacy-policy heading; Qwen matched the gold extraction.",
        "metrics": {
          "pulpie": {
            "char_f1": 0.978,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.25,
            "length_ratio": 1.045,
            "wall_seconds": 0.233,
            "blocks_kept": 5,
            "blocks_dropped": 3
          },
          "qwen": {
            "char_f1": 1.0,
            "main_phrase_coverage": 1.0,
            "boilerplate_phrase_rate": 0.0,
            "length_ratio": 1.0,
            "wall_seconds": 4.716,
            "prompt_eval_count": 675,
            "eval_count": 145
          }
        },
        "artifacts": {
          "input_html": "<!doctype html>\n<html lang=\"hi\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>राजस्थान के गांवों में सौर माइक्रोग्रिड का परीक्षण शुरू</title>\n  <style>.ad { color: red; }</style>\n  <script>window.analytics = true;</script>\n</head>\n<body>\n  <header>\n    <nav>Home | World | Markets | Sports | ताजा खबर</nav>\n  </header>\n  <aside class=\"ad\">विज्ञापन</aside>\n  <main>\n    <article>\n      <h1>राजस्थान के गांवों में सौर माइक्रोग्रिड का परीक्षण शुरू</h1>\n      <p>राजस्थान ऊर्जा विभाग ने तीन गांवों में सौर माइक्रोग्रिड का परीक्षण शुरू किया है।</p>\n<p>इस परियोजना से शाम के समय सिंचाई पंप, छोटे कारोबार और सामुदायिक भवनों को स्थिर बिजली मिलेगी।</p>\n<p>अधिकारियों ने कहा कि छह महीने के आंकड़ों के बाद मॉडल को अन्य सूखे क्षेत्रों में लागू किया जाएगा।</p>\n    </article>\n  </main>\n  <section aria-label=\"related\">\n    <h2>गोपनीयता नीति</h2>\n    <ul><li>ताजा खबर</li><li>विज्ञापन</li><li>न्यूज़लेटर की सदस्यता लें</li><li>गोपनीयता नीति</li></ul>\n  </section>\n  <footer>न्यूज़लेटर की सदस्यता लें · गोपनीयता नीति</footer>\n</body>\n</html>",
          "gold": "# राजस्थान के गांवों में सौर माइक्रोग्रिड का परीक्षण शुरू\n\nराजस्थान ऊर्जा विभाग ने तीन गांवों में सौर माइक्रोग्रिड का परीक्षण शुरू किया है।\n\nइस परियोजना से शाम के समय सिंचाई पंप, छोटे कारोबार और सामुदायिक भवनों को स्थिर बिजली मिलेगी।\n\nअधिकारियों ने कहा कि छह महीने के आंकड़ों के बाद मॉडल को अन्य सूखे क्षेत्रों में लागू किया जाएगा।\n",
          "pulpie": "# राजस्थान के गांवों में सौर माइक्रोग्रिड का परीक्षण शुरू\n\nराजस्थान ऊर्जा विभाग ने तीन गांवों में सौर माइक्रोग्रिड का परीक्षण शुरू किया है।\n\nइस परियोजना से शाम के समय सिंचाई पंप, छोटे कारोबार और सामुदायिक भवनों को स्थिर बिजली मिलेगी।\n\nअधिकारियों ने कहा कि छह महीने के आंकड़ों के बाद मॉडल को अन्य सूखे क्षेत्रों में लागू किया जाएगा।\n\n## गोपनीयता नीति\n",
          "qwen": "# राजस्थान के गांवों में सौर माइक्रोग्रिड का परीक्षण शुरू\n\nराजस्थान ऊर्जा विभाग ने तीन गांवों में सौर माइक्रोग्रिड का परीक्षण शुरू किया है।\n\nइस परियोजना से शाम के समय सिंचाई पंप, छोटे कारोबार और सामुदायिक भवनों को स्थिर बिजली मिलेगी।\n\nअधिकारियों ने कहा कि छह महीने के आंकड़ों के बाद मॉडल को अन्य सूखे क्षेत्रों में लागू किया जाएगा।\n"
        }
      }
    ],
    "live": [
      {
        "id": "cna_singapore",
        "language": "English",
        "title": "Retailers, wholesalers face logistical challenges halfway through beverage container return scheme transition period - CNA",
        "source_url": "https://www.channelnewsasia.com/singapore/beverage-container-return-scheme-10-cent-deposit-errors-transition-6229386",
        "final_url": "https://www.channelnewsasia.com/singapore/beverage-container-return-scheme-10-cent-deposit-errors-transition-6229386",
        "winner": "Pulpie at 32k; Qwen recovers at 128k with high latency",
        "note": "32k Qwen hit the context cap and summarized. The 128k steady rerun saw 57,316 prompt tokens and produced the full extraction, but took 204.83s.",
        "screenshot": null,
        "input": {
          "rendered_html_chars": 157638,
          "visible_text_chars": 15432
        },
        "metrics": {
          "pulpie": {
            "wall_seconds": 6.497,
            "output_chars": 14846,
            "blocks_kept": 84,
            "blocks_dropped": 282
          },
          "qwen_32k": {
            "wall_seconds": 78.548,
            "output_chars": 967,
            "prompt_eval_count": 32768,
            "eval_count": 211,
            "prompt_eval_duration_seconds": 45.242,
            "eval_duration_seconds": 25.09
          },
          "qwen_128k_first": {
            "wall_seconds": 212.538,
            "output_chars": 15284,
            "prompt_eval_count": 57316,
            "eval_count": 3521,
            "prompt_eval_duration_seconds": 92.505,
            "eval_duration_seconds": 110.754
          },
          "qwen_128k_steady": {
            "wall_seconds": 204.829,
            "output_chars": 15284,
            "prompt_eval_count": 57316,
            "eval_count": 3521,
            "load_duration_seconds": 0.129,
            "prompt_eval_duration_seconds": 92.035,
            "eval_duration_seconds": 110.851
          }
        },
        "artifacts": {
          "visible_text": "Original visible text\n\nVery short source sample:\n\"The National Environment Agency and BCRS\"\n\nVisible-text diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://www.channelnewsasia.com/singapore/beverage-container-return-scheme-10-cent-deposit-errors-transition-6229386\n\nArtifact stats:\n- characters: 15,433\n- words: 2,425\n- nonblank_lines: 177\n- headings: 0\n- images: 0\n- links: 0\n\nRedacted structure preview:\n1. paragraph, 4 words\n2. paragraph, 2 words\n3. paragraph, 2 words\n4. paragraph, 2 words\n5. paragraph, 1 words\n6. paragraph, 1 words\n7. paragraph, 3 words\n8. paragraph, 1 words\n9. paragraph, 3 words\n10. paragraph, 2 words\n11. paragraph, 2 words\n12. paragraph, 1 words\n13. paragraph, 2 words\n14. paragraph, 1 words\n15. paragraph, 2 words\n16. paragraph, 1 words\n17. paragraph, 1 words\n18. paragraph, 1 words\n19. ...",
          "rendered_html": "Rendered HTML input diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://www.channelnewsasia.com/singapore/beverage-container-return-scheme-10-cent-deposit-errors-transition-6229386\n\nArtifact stats:\n- characters: 157,638\n- words: 8,118\n- tags: 3,024\n- links: 451\n- images: 51\n- paragraphs: 81\n- headings: 30\n\nRedacted structure preview:\n1. <a> block\n2. <header> block\n3. <a> block\n4. <img> block\n5. <section> block\n6. <nav> block\n7. <a> block\n8. <a> block\n9. <a> block\n10. <nav> block\n11. <a> block\n12. <a> block\n13. <a> block\n14. <a> block\n15. <nav> block\n16. <h2> block\n17. <a> block\n18. <a> block\n19. ...",
          "pulpie": "Pulpie output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://www.channelnewsasia.com/singapore/beverage-container-return-scheme-10-cent-deposit-errors-transition-6229386\n\nReviewer note: 32k Qwen hit the context cap and summarized. The 128k steady rerun saw 57,316 prompt tokens and produced the full extraction, but took 204.83s.\n\nArtifact stats:\n- characters: 14,847\n- words: 2,105\n- nonblank_lines: 80\n- headings: 4\n- images: 5\n- links: 4\n\nRedacted structure preview:\n1. H5 heading\n2. H1 heading\n3. paragraph, 26 words\n4. image/caption block\n5. paragraph, 29 words\n6. paragraph, 31 words\n7. paragraph, 37 words\n8. paragraph, 37 words\n9. paragraph, 42 words\n10. paragraph, 28 words\n11. paragraph, 15 words\n12. paragraph, 42 words\n13. paragraph, 23 words\n14. paragraph, 29 words\n15. paragraph, 16 words\n16. paragraph, 35 words\n17. paragraph, 30 words\n18. image/caption block\n19. ...",
          "qwen_32k": "Qwen 32k output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://www.channelnewsasia.com/singapore/beverage-container-return-scheme-10-cent-deposit-errors-transition-6229386\n\nReviewer note: 32k Qwen hit the context cap and summarized. The 128k steady rerun saw 57,316 prompt tokens and produced the full extraction, but took 204.83s.\n\nArtifact stats:\n- characters: 968\n- words: 136\n- nonblank_lines: 12\n- headings: 0\n- images: 0\n- links: 0\n\nRedacted structure preview:\n1. paragraph, 14 words\n2. paragraph, 14 words\n3. paragraph, 2 words\n4. list item, 21 words\n5. list item, 9 words\n6. list item, 17 words\n7. paragraph, 5 words\n8. paragraph, 12 words\n9. list item, 6 words\n10. list item, 11 words\n11. list item, 11 words\n12. list item, 14 words",
          "qwen_128k": "Qwen 128k output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://www.channelnewsasia.com/singapore/beverage-container-return-scheme-10-cent-deposit-errors-transition-6229386\n\nReviewer note: 32k Qwen hit the context cap and summarized. The 128k steady rerun saw 57,316 prompt tokens and produced the full extraction, but took 204.83s.\n\nArtifact stats:\n- characters: 15,285\n- words: 2,124\n- nonblank_lines: 85\n- headings: 3\n- images: 5\n- links: 11\n\nRedacted structure preview:\n1. H1 heading\n2. paragraph, 26 words\n3. image/caption block\n4. paragraph, 29 words\n5. paragraph, 31 words\n6. paragraph, 37 words\n7. paragraph, 37 words\n8. paragraph, 42 words\n9. paragraph, 28 words\n10. paragraph, 15 words\n11. paragraph, 42 words\n12. paragraph, 23 words\n13. paragraph, 29 words\n14. paragraph, 16 words\n15. paragraph, 35 words\n16. paragraph, 30 words\n17. H2 heading\n18. paragraph, 34 words\n19. ..."
        }
      },
      {
        "id": "cnn_politics",
        "language": "English",
        "title": "‘I didn’t think it was a foul’: Trump says he asked FIFA president for review of controversial red card | CNN Politics",
        "source_url": "https://edition.cnn.com/2026/07/06/politics/trump-red-card-fifa-world-cup-balogun",
        "final_url": "https://edition.cnn.com/2026/07/06/politics/trump-red-card-fifa-world-cup-balogun",
        "winner": "Qwen",
        "note": "Both extracted the article body; Qwen kept cleaner metadata and markdown.",
        "screenshot": null,
        "input": {
          "rendered_html_chars": 118081,
          "visible_text_chars": 9445
        },
        "metrics": {
          "pulpie": {
            "wall_seconds": 1.063,
            "output_chars": 6917,
            "blocks_kept": 34,
            "blocks_dropped": 98
          },
          "qwen_32k": {
            "wall_seconds": 79.54,
            "output_chars": 6644,
            "prompt_eval_count": 27474,
            "eval_count": 1462,
            "prompt_eval_duration_seconds": 37.253,
            "eval_duration_seconds": 41.327
          }
        },
        "artifacts": {
          "visible_text": "Original visible text\n\nVery short source sample:\n\"Trump: ‘I asked for a review\"\n\nVisible-text diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://edition.cnn.com/2026/07/06/politics/trump-red-card-fifa-world-cup-balogun\n\nArtifact stats:\n- characters: 9,446\n- words: 1,586\n- nonblank_lines: 201\n- headings: 0\n- images: 0\n- links: 0\n\nRedacted structure preview:\n1. paragraph, 2 words\n2. paragraph, 1 words\n3. paragraph, 2 words\n4. paragraph, 1 words\n5. paragraph, 2 words\n6. paragraph, 2 words\n7. paragraph, 2 words\n8. paragraph, 2 words\n9. paragraph, 1 words\n10. paragraph, 1 words\n11. paragraph, 2 words\n12. paragraph, 1 words\n13. paragraph, 3 words\n14. paragraph, 19 words\n15. paragraph, 1 words\n16. paragraph, 2 words\n17. paragraph, 1 words\n18. paragraph, 2 words\n19. ...",
          "rendered_html": "Rendered HTML input diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://edition.cnn.com/2026/07/06/politics/trump-red-card-fifa-world-cup-balogun\n\nArtifact stats:\n- characters: 118,081\n- words: 5,867\n- tags: 1,573\n- links: 342\n- images: 13\n- paragraphs: 35\n- headings: 11\n\nRedacted structure preview:\n1. <header> block\n2. <h3> block\n3. <nav> block\n4. <a> block\n5. <a> block\n6. <nav> block\n7. <a> block\n8. <a> block\n9. <a> block\n10. <a> block\n11. <a> block\n12. <a> block\n13. <a> block\n14. <a> block\n15. <a> block\n16. <a> block\n17. <a> block\n18. <a> block\n19. ...",
          "pulpie": "Pulpie output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://edition.cnn.com/2026/07/06/politics/trump-red-card-fifa-world-cup-balogun\n\nReviewer note: Both extracted the article body; Qwen kept cleaner metadata and markdown.\n\nArtifact stats:\n- characters: 6,918\n- words: 1,096\n- nonblank_lines: 34\n- headings: 3\n- images: 1\n- links: 4\n\nRedacted structure preview:\n1. H1 heading\n2. paragraph, 12 words\n3. image/caption block\n4. paragraph, 12 words\n5. paragraph, 46 words\n6. paragraph, 28 words\n7. paragraph, 49 words\n8. paragraph, 11 words\n9. paragraph, 73 words\n10. paragraph, 25 words\n11. paragraph, 32 words\n12. paragraph, 59 words\n13. paragraph, 47 words\n14. paragraph, 39 words\n15. paragraph, 25 words\n16. paragraph, 23 words\n17. paragraph, 27 words\n18. H2 heading\n19. ...",
          "qwen_32k": "Qwen 32k output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://edition.cnn.com/2026/07/06/politics/trump-red-card-fifa-world-cup-balogun\n\nReviewer note: Both extracted the article body; Qwen kept cleaner metadata and markdown.\n\nArtifact stats:\n- characters: 6,645\n- words: 1,082\n- nonblank_lines: 33\n- headings: 3\n- images: 0\n- links: 3\n\nRedacted structure preview:\n1. H1 heading\n2. paragraph, 5 words\n3. paragraph, 11 words\n4. paragraph, 46 words\n5. paragraph, 28 words\n6. paragraph, 49 words\n7. paragraph, 11 words\n8. paragraph, 73 words\n9. paragraph, 25 words\n10. paragraph, 32 words\n11. paragraph, 59 words\n12. paragraph, 47 words\n13. paragraph, 39 words\n14. paragraph, 25 words\n15. paragraph, 23 words\n16. paragraph, 27 words\n17. H2 heading\n18. paragraph, 38 words\n19. ..."
        }
      },
      {
        "id": "github_pages_docs",
        "language": "English technical docs",
        "title": "Creating a GitHub Pages site - GitHub Docs",
        "source_url": "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site",
        "final_url": "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site",
        "winner": "Qwen",
        "note": "Qwen produced the cleaner documentation extraction; Pulpie kept some screenshot/UI residue.",
        "screenshot": null,
        "input": {
          "rendered_html_chars": 23051,
          "visible_text_chars": 7888
        },
        "metrics": {
          "pulpie": {
            "wall_seconds": 0.678,
            "output_chars": 8816,
            "blocks_kept": 52,
            "blocks_dropped": 27
          },
          "qwen_32k": {
            "wall_seconds": 62.372,
            "output_chars": 9214,
            "prompt_eval_count": 6353,
            "eval_count": 2049,
            "prompt_eval_duration_seconds": 7.568,
            "eval_duration_seconds": 53.643
          }
        },
        "artifacts": {
          "visible_text": "Original visible text\n\nVery short source sample:\n\"You can create a GitHub Pages\"\n\nVisible-text diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site\n\nArtifact stats:\n- characters: 7,889\n- words: 1,309\n- nonblank_lines: 105\n- headings: 0\n- images: 0\n- links: 0\n\nRedacted structure preview:\n1. paragraph, 4 words\n2. paragraph, 2 words\n3. paragraph, 5 words\n4. paragraph, 3 words\n5. paragraph, 2 words\n6. paragraph, 1 words\n7. paragraph, 2 words\n8. paragraph, 1 words\n9. paragraph, 2 words\n10. paragraph, 4 words\n11. paragraph, 5 words\n12. paragraph, 3 words\n13. paragraph, 3 words\n14. paragraph, 3 words\n15. paragraph, 5 words\n16. paragraph, 3 words\n17. paragraph, 4 words\n18. paragraph, 4 words\n19. ...",
          "rendered_html": "Rendered HTML input diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site\n\nArtifact stats:\n- characters: 23,051\n- words: 1,639\n- tags: 539\n- links: 80\n- images: 4\n- paragraphs: 43\n- headings: 16\n\nRedacted structure preview:\n1. <a> block\n2. <header> block\n3. <a> block\n4. <a> block\n5. <nav> block\n6. <a> block\n7. <a> block\n8. <a> block\n9. <nav> block\n10. <a> block\n11. <h2> block\n12. <a> block\n13. <nav> block\n14. <a> block\n15. <a> block\n16. <a> block\n17. <a> block\n18. <a> block\n19. ...",
          "pulpie": "Pulpie output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site\n\nReviewer note: Qwen produced the cleaner documentation extraction; Pulpie kept some screenshot/UI residue.\n\nArtifact stats:\n- characters: 8,817\n- words: 1,215\n- nonblank_lines: 51\n- headings: 9\n- images: 4\n- links: 17\n\nRedacted structure preview:\n1. H1 heading\n2. paragraph, 13 words\n3. H2 heading\n4. paragraph, 39 words\n5. H2 heading\n6. H2 heading\n7. paragraph, 14 words\n8. paragraph, 71 words\n9. paragraph, 20 words\n10. paragraph, 18 words\n11. paragraph, 14 words\n12. image/caption block\n13. paragraph, 34 words\n14. paragraph, 71 words\n15. paragraph, 11 words\n16. paragraph, 6 words\n17. paragraph, 4 words\n18. H2 heading\n19. ...",
          "qwen_32k": "Qwen 32k output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site\n\nReviewer note: Qwen produced the cleaner documentation extraction; Pulpie kept some screenshot/UI residue.\n\nArtifact stats:\n- characters: 9,215\n- words: 1,217\n- nonblank_lines: 64\n- headings: 10\n- images: 0\n- links: 27\n\nRedacted structure preview:\n1. H1 heading\n2. paragraph, 13 words\n3. H2 heading\n4. paragraph, 39 words\n5. H2 heading\n6. list item, 7 words\n7. list item, 4 words\n8. list item, 5 words\n9. list item, 4 words\n10. list item, 6 words\n11. list item, 3 words\n12. list item, 3 words\n13. H2 heading\n14. paragraph, 14 words\n15. paragraph, 71 words\n16. paragraph, 20 words\n17. paragraph, 18 words\n18. paragraph, 14 words\n19. ..."
        }
      },
      {
        "id": "thai_active_air",
        "language": "Thai",
        "title": "ชาวเชียงใหม่รวมตัวเรียกร้องแก้ปัญหาฝุ่น ผลักดัน พ.ร.บ.อากาศสะอาด | The Active",
        "source_url": "https://theactive.thaipbs.or.th/news/environment-20260504",
        "final_url": "https://theactive.thaipbs.or.th/news/environment-20260504",
        "winner": "Pulpie",
        "note": "Pulpie preserved the Thai article text better. Qwen's 32k output visibly corrupted Thai characters.",
        "screenshot": null,
        "input": {
          "rendered_html_chars": 33849,
          "visible_text_chars": 3873
        },
        "metrics": {
          "pulpie": {
            "wall_seconds": 0.89,
            "output_chars": 2299,
            "blocks_kept": 14,
            "blocks_dropped": 84
          },
          "qwen_32k": {
            "wall_seconds": 46.406,
            "output_chars": 2358,
            "prompt_eval_count": 13105,
            "eval_count": 1120,
            "prompt_eval_duration_seconds": 15.807,
            "eval_duration_seconds": 29.841
          }
        },
        "artifacts": {
          "visible_text": "Original visible text\n\nVery short source sample:\n\"เมื่อวันที่ 3 พ.ค.69 ที่อนุสาวรีย์สามกษัตริย์ อ.เมือง จ.เชี…\"\n\nVisible-text diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://theactive.thaipbs.or.th/news/environment-20260504\n\nArtifact stats:\n- characters: 3,874\n- words: 306\n- nonblank_lines: 107\n- headings: 0\n- images: 0\n- links: 0\n\nRedacted structure preview:\n1. paragraph, 2 words\n2. paragraph, 2 words\n3. paragraph, 3 words\n4. paragraph, 1 words\n5. paragraph, 1 words\n6. paragraph, 1 words\n7. paragraph, 1 words\n8. paragraph, 1 words\n9. paragraph, 1 words\n10. paragraph, 1 words\n11. paragraph, 3 words\n12. paragraph, 3 words\n13. paragraph, 1 words\n14. paragraph, 9 words\n15. paragraph, 9 words\n16. paragraph, 15 words\n17. paragraph, 7 words\n18. paragraph, 17 words\n19. ...",
          "rendered_html": "Rendered HTML input diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://theactive.thaipbs.or.th/news/environment-20260504\n\nArtifact stats:\n- characters: 33,849\n- words: 875\n- tags: 898\n- links: 175\n- images: 17\n- paragraphs: 20\n- headings: 14\n\nRedacted structure preview:\n1. <img> block\n2. <a> block\n3. <img> block\n4. <header> block\n5. <a> block\n6. <img> block\n7. <nav> block\n8. <a> block\n9. <a> block\n10. <a> block\n11. <a> block\n12. <a> block\n13. <a> block\n14. <a> block\n15. <a> block\n16. <a> block\n17. <a> block\n18. <a> block\n19. ...",
          "pulpie": "Pulpie output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://theactive.thaipbs.or.th/news/environment-20260504\n\nReviewer note: Pulpie preserved the Thai article text better. Qwen's 32k output visibly corrupted Thai characters.\n\nArtifact stats:\n- characters: 2,300\n- words: 107\n- nonblank_lines: 11\n- headings: 2\n- images: 4\n- links: 0\n\nRedacted structure preview:\n1. H1 heading\n2. H2 heading\n3. paragraph, 9 words\n4. paragraph, 15 words\n5. blockquote, 8 words\n6. paragraph, 17 words\n7. paragraph, 8 words\n8. blockquote, 8 words\n9. blockquote, 10 words\n10. paragraph, 17 words\n11. image/caption block",
          "qwen_32k": "Qwen 32k output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://theactive.thaipbs.or.th/news/environment-20260504\n\nReviewer note: Pulpie preserved the Thai article text better. Qwen's 32k output visibly corrupted Thai characters.\n\nArtifact stats:\n- characters: 2,359\n- words: 117\n- nonblank_lines: 17\n- headings: 2\n- images: 4\n- links: 4\n\nRedacted structure preview:\n1. H1 heading\n2. paragraph, 3 words\n3. H2 heading\n4. paragraph, 9 words\n5. paragraph, 15 words\n6. blockquote, 8 words\n7. paragraph, 17 words\n8. paragraph, 8 words\n9. blockquote, 8 words\n10. blockquote, 10 words\n11. paragraph, 16 words\n12. image/caption block\n13. image/caption block\n14. image/caption block\n15. image/caption block\n16. paragraph, 2 words\n17. paragraph, 3 words"
        }
      },
      {
        "id": "kompas_jakarta",
        "language": "Indonesian",
        "title": "JEFF 2026 Jadi Ruang Kolaborasi Warga dan Pemprov DKI Wujudkan Jakarta Lebih Bersih dan Berkelanjutan",
        "source_url": "https://biz.kompas.com/read/2026/06/18/171335828/jeff-2026-jadi-ruang-kolaborasi-warga-dan-pemprov-dki-wujudkan-jakarta-lebih",
        "final_url": "https://biz.kompas.com/read/2026/06/18/171335828/jeff-2026-jadi-ruang-kolaborasi-warga-dan-pemprov-dki-wujudkan-jakarta-lebih",
        "winner": "Qwen",
        "note": "Qwen was cleaner around tags/byline; Pulpie captured the body but included image carousel/feedback clutter.",
        "screenshot": null,
        "input": {
          "rendered_html_chars": 83590,
          "visible_text_chars": 6832
        },
        "metrics": {
          "pulpie": {
            "wall_seconds": 8.179,
            "output_chars": 6922,
            "blocks_kept": 29,
            "blocks_dropped": 173
          },
          "qwen_32k": {
            "wall_seconds": 84.636,
            "output_chars": 6590,
            "prompt_eval_count": 20908,
            "eval_count": 1588,
            "prompt_eval_duration_seconds": 40.13,
            "eval_duration_seconds": 43.524
          }
        },
        "artifacts": {
          "visible_text": "Original visible text\n\nVery short source sample:\n\"JEFF 2026 Jadi Ruang Kolaborasi Warga\"\n\nVisible-text diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://biz.kompas.com/read/2026/06/18/171335828/jeff-2026-jadi-ruang-kolaborasi-warga-dan-pemprov-dki-wujudkan-jakarta-lebih\n\nArtifact stats:\n- characters: 6,833\n- words: 907\n- nonblank_lines: 126\n- headings: 0\n- images: 0\n- links: 0\n\nRedacted structure preview:\n1. paragraph, 3 words\n2. paragraph, 1 words\n3. paragraph, 1 words\n4. paragraph, 1 words\n5. paragraph, 1 words\n6. paragraph, 1 words\n7. paragraph, 1 words\n8. paragraph, 1 words\n9. paragraph, 1 words\n10. paragraph, 1 words\n11. paragraph, 1 words\n12. paragraph, 1 words\n13. paragraph, 1 words\n14. paragraph, 1 words\n15. paragraph, 1 words\n16. paragraph, 1 words\n17. paragraph, 15 words\n18. paragraph, 5 words\n19. ...",
          "rendered_html": "Rendered HTML input diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://biz.kompas.com/read/2026/06/18/171335828/jeff-2026-jadi-ruang-kolaborasi-warga-dan-pemprov-dki-wujudkan-jakarta-lebih\n\nArtifact stats:\n- characters: 83,590\n- words: 3,336\n- tags: 1,219\n- links: 340\n- images: 29\n- paragraphs: 26\n- headings: 1\n\nRedacted structure preview:\n1. <a> block\n2. <img> block\n3. <a> block\n4. <a> block\n5. <img> block\n6. <a> block\n7. <a> block\n8. <a> block\n9. <a> block\n10. <a> block\n11. <a> block\n12. <a> block\n13. <a> block\n14. <a> block\n15. <a> block\n16. <a> block\n17. <img> block\n18. <a> block\n19. ...",
          "pulpie": "Pulpie output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://biz.kompas.com/read/2026/06/18/171335828/jeff-2026-jadi-ruang-kolaborasi-warga-dan-pemprov-dki-wujudkan-jakarta-lebih\n\nReviewer note: Qwen was cleaner around tags/byline; Pulpie captured the body but included image carousel/feedback clutter.\n\nArtifact stats:\n- characters: 6,923\n- words: 724\n- nonblank_lines: 29\n- headings: 1\n- images: 7\n- links: 10\n\nRedacted structure preview:\n1. paragraph, 15 words\n2. H1 heading\n3. image/caption block\n4. paragraph, 5 words\n5. paragraph, 3 words\n6. paragraph, 3 words\n7. paragraph, 3 words\n8. paragraph, 3 words\n9. paragraph, 44 words\n10. paragraph, 59 words\n11. paragraph, 30 words\n12. paragraph, 36 words\n13. paragraph, 42 words\n14. paragraph, 36 words\n15. paragraph, 27 words\n16. paragraph, 30 words\n17. paragraph, 56 words\n18. paragraph, 25 words\n19. ...",
          "qwen_32k": "Qwen 32k output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://biz.kompas.com/read/2026/06/18/171335828/jeff-2026-jadi-ruang-kolaborasi-warga-dan-pemprov-dki-wujudkan-jakarta-lebih\n\nReviewer note: Qwen was cleaner around tags/byline; Pulpie captured the body but included image carousel/feedback clutter.\n\nArtifact stats:\n- characters: 6,591\n- words: 710\n- nonblank_lines: 28\n- headings: 1\n- images: 2\n- links: 9\n\nRedacted structure preview:\n1. H1 heading\n2. paragraph, 5 words\n3. paragraph, 44 words\n4. paragraph, 59 words\n5. paragraph, 30 words\n6. paragraph, 36 words\n7. paragraph, 42 words\n8. paragraph, 36 words\n9. paragraph, 27 words\n10. paragraph, 30 words\n11. paragraph, 56 words\n12. paragraph, 25 words\n13. paragraph, 28 words\n14. paragraph, 31 words\n15. image/caption block\n16. paragraph, 51 words\n17. paragraph, 27 words\n18. paragraph, 33 words\n19. ..."
        }
      },
      {
        "id": "vnexpress_latest",
        "language": "Vietnamese",
        "title": "Ronaldo bật khóc khi chia tay World Cup 2026 - Báo VnExpress Thể thao",
        "source_url": "https://vnexpress.net/",
        "final_url": "https://vnexpress.net/ronaldo-bat-khoc-khi-chia-tay-world-cup-2026-5094244.html",
        "winner": "Qwen",
        "note": "Qwen stopped at the byline cleanly; Pulpie included reader comments after the article.",
        "screenshot": null,
        "input": {
          "rendered_html_chars": 98051,
          "visible_text_chars": 8493
        },
        "metrics": {
          "pulpie": {
            "wall_seconds": 3.529,
            "output_chars": 4762,
            "blocks_kept": 19,
            "blocks_dropped": 274
          },
          "qwen_32k": {
            "wall_seconds": 85.668,
            "output_chars": 3919,
            "prompt_eval_count": 28931,
            "eval_count": 1262,
            "prompt_eval_duration_seconds": 49.168,
            "eval_duration_seconds": 35.655
          }
        },
        "artifacts": {
          "visible_text": "Original visible text\n\nVery short source sample:\n\"MỹThủ quân Bồ Đào Nha không\"\n\nVisible-text diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://vnexpress.net/ronaldo-bat-khoc-khi-chia-tay-world-cup-2026-5094244.html\n\nArtifact stats:\n- characters: 8,494\n- words: 1,780\n- nonblank_lines: 194\n- headings: 0\n- images: 0\n- links: 0\n\nRedacted structure preview:\n1. paragraph, 1 words\n2. paragraph, 2 words\n3. paragraph, 2 words\n4. paragraph, 2 words\n5. paragraph, 3 words\n6. paragraph, 2 words\n7. paragraph, 2 words\n8. paragraph, 2 words\n9. paragraph, 2 words\n10. paragraph, 3 words\n11. paragraph, 1 words\n12. paragraph, 2 words\n13. paragraph, 3 words\n14. paragraph, 8 words\n15. paragraph, 3 words\n16. paragraph, 3 words\n17. paragraph, 2 words\n18. paragraph, 2 words\n19. ...",
          "rendered_html": "Rendered HTML input diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://vnexpress.net/ronaldo-bat-khoc-khi-chia-tay-world-cup-2026-5094244.html\n\nArtifact stats:\n- characters: 98,051\n- words: 5,812\n- tags: 2,117\n- links: 263\n- images: 52\n- paragraphs: 40\n- headings: 17\n\nRedacted structure preview:\n1. <section> block\n2. <a> block\n3. <a> block\n4. <a> block\n5. <a> block\n6. <a> block\n7. <a> block\n8. <a> block\n9. <a> block\n10. <a> block\n11. <header> block\n12. <a> block\n13. <img> block\n14. <a> block\n15. <a> block\n16. <a> block\n17. <a> block\n18. <a> block\n19. ...",
          "pulpie": "Pulpie output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://vnexpress.net/ronaldo-bat-khoc-khi-chia-tay-world-cup-2026-5094244.html\n\nReviewer note: Qwen stopped at the byline cleanly; Pulpie included reader comments after the article.\n\nArtifact stats:\n- characters: 4,763\n- words: 849\n- nonblank_lines: 19\n- headings: 1\n- images: 3\n- links: 9\n\nRedacted structure preview:\n1. H1 heading\n2. paragraph, 36 words\n3. image/caption block\n4. paragraph, 27 words\n5. paragraph, 70 words\n6. paragraph, 71 words\n7. image/caption block\n8. paragraph, 28 words\n9. paragraph, 50 words\n10. paragraph, 88 words\n11. paragraph, 44 words\n12. paragraph, 126 words\n13. paragraph, 6 words\n14. paragraph, 57 words\n15. paragraph, 38 words\n16. paragraph, 6 words\n17. paragraph, 18 words\n18. paragraph, 101 words\n19. ...",
          "qwen_32k": "Qwen 32k output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://vnexpress.net/ronaldo-bat-khoc-khi-chia-tay-world-cup-2026-5094244.html\n\nReviewer note: Qwen stopped at the byline cleanly; Pulpie included reader comments after the article.\n\nArtifact stats:\n- characters: 3,920\n- words: 713\n- nonblank_lines: 17\n- headings: 2\n- images: 2\n- links: 6\n\nRedacted structure preview:\n1. H1 heading\n2. paragraph, 1 words\n3. paragraph, 36 words\n4. image/caption block\n5. paragraph, 27 words\n6. paragraph, 70 words\n7. paragraph, 71 words\n8. image/caption block\n9. paragraph, 28 words\n10. paragraph, 50 words\n11. paragraph, 88 words\n12. paragraph, 44 words\n13. paragraph, 126 words\n14. H3 heading\n15. paragraph, 57 words\n16. paragraph, 38 words\n17. paragraph, 5 words"
        }
      },
      {
        "id": "nippon_japan_timeline",
        "language": "Japanese",
        "title": "2026年6月　日本の出来事 | nippon.com",
        "source_url": "https://www.nippon.com/ja/news/q202606/",
        "final_url": "https://www.nippon.com/ja/news/q202606/",
        "winner": "Pulpie",
        "note": "Both captured the timeline; Pulpie stayed closer to the main content while Qwen kept tags/series/related links.",
        "screenshot": null,
        "input": {
          "rendered_html_chars": 31502,
          "visible_text_chars": 5445
        },
        "metrics": {
          "pulpie": {
            "wall_seconds": 1.429,
            "output_chars": 4441,
            "blocks_kept": 74,
            "blocks_dropped": 219
          },
          "qwen_32k": {
            "wall_seconds": 131.67,
            "output_chars": 6314,
            "prompt_eval_count": 15006,
            "eval_count": 3881,
            "prompt_eval_duration_seconds": 18.433,
            "eval_duration_seconds": 104.7
          }
        },
        "artifacts": {
          "visible_text": "Original visible text\n\nVery short source sample:\n\"少子化が止まらない日本、皇室も跡継ぎ問題は待ったなしで、皇室典範改正案が国会に提出された。サッカーW杯は決勝トーナメン…\"\n\nVisible-text diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://www.nippon.com/ja/news/q202606/\n\nArtifact stats:\n- characters: 5,446\n- words: 328\n- nonblank_lines: 243\n- headings: 0\n- images: 0\n- links: 0\n\nRedacted structure preview:\n1. paragraph, 1 words\n2. paragraph, 1 words\n3. paragraph, 1 words\n4. paragraph, 1 words\n5. paragraph, 1 words\n6. paragraph, 1 words\n7. paragraph, 1 words\n8. paragraph, 1 words\n9. paragraph, 1 words\n10. paragraph, 1 words\n11. paragraph, 1 words\n12. paragraph, 1 words\n13. paragraph, 1 words\n14. paragraph, 1 words\n15. paragraph, 1 words\n16. paragraph, 1 words\n17. paragraph, 1 words\n18. paragraph, 1 words\n19. ...",
          "rendered_html": "Rendered HTML input diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://www.nippon.com/ja/news/q202606/\n\nArtifact stats:\n- characters: 31,502\n- words: 813\n- tags: 1,132\n- links: 238\n- images: 31\n- paragraphs: 156\n- headings: 34\n\nRedacted structure preview:\n1. <a> block\n2. <header> block\n3. <nav> block\n4. <a> block\n5. <img> block\n6. <a> block\n7. <a> block\n8. <a> block\n9. <a> block\n10. <a> block\n11. <a> block\n12. <a> block\n13. <a> block\n14. <a> block\n15. <a> block\n16. <a> block\n17. <a> block\n18. <a> block\n19. ...",
          "pulpie": "Pulpie output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://www.nippon.com/ja/news/q202606/\n\nReviewer note: Both captured the timeline; Pulpie stayed closer to the main content while Qwen kept tags/series/related links.\n\nArtifact stats:\n- characters: 4,442\n- words: 110\n- nonblank_lines: 74\n- headings: 25\n- images: 9\n- links: 9\n\nRedacted structure preview:\n1. H1 heading\n2. paragraph, 1 words\n3. H2 heading\n4. H3 heading\n5. paragraph, 1 words\n6. H3 heading\n7. paragraph, 1 words\n8. H3 heading\n9. paragraph, 1 words\n10. paragraph, 1 words\n11. H3 heading\n12. paragraph, 1 words\n13. paragraph, 1 words\n14. paragraph, 1 words\n15. H3 heading\n16. paragraph, 1 words\n17. paragraph, 1 words\n18. paragraph, 1 words\n19. ...",
          "qwen_32k": "Qwen 32k output diagnostic\n\nPublic preview: full live page text and extracted article bodies are not republished here.\nSource page: https://www.nippon.com/ja/news/q202606/\n\nReviewer note: Both captured the timeline; Pulpie stayed closer to the main content while Qwen kept tags/series/related links.\n\nArtifact stats:\n- characters: 6,315\n- words: 194\n- nonblank_lines: 97\n- headings: 28\n- images: 9\n- links: 33\n\nRedacted structure preview:\n1. H1 heading\n2. paragraph, 3 words\n3. paragraph, 7 words\n4. paragraph, 1 words\n5. paragraph, 1 words\n6. H2 heading\n7. H3 heading\n8. paragraph, 1 words\n9. H3 heading\n10. paragraph, 1 words\n11. H3 heading\n12. paragraph, 1 words\n13. paragraph, 1 words\n14. H3 heading\n15. paragraph, 1 words\n16. paragraph, 1 words\n17. paragraph, 1 words\n18. H3 heading\n19. ..."
        }
      }
    ]
  }
};
