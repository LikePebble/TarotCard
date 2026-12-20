# Docker 개발 프리뷰

미니앱은 TarotCard 루트 npm workspace입니다. 루트 `package-lock.json`을 사용하고 별도 miniapp lockfile은 만들지 않습니다. React 18 전용 의존성은 miniapp의 별도 컨테이너 볼륨으로 유지합니다.

이 Mac에서는 공유 스택 `tarot-miniapp`을 사용합니다.

```bash
python3 ~/.codex/bin/devserver_guard.py plan tarot-miniapp
python3 ~/.codex/bin/devserver_guard.py start tarot-miniapp
```

가드의 실행 한도와 보호 검사를 통과한 경우에만 시작됩니다. 다른 프로젝트를 임의로 정지하거나 가드를 우회하지 않습니다.

- 로컬: `http://localhost:3316/`
- 원격 접속은 아직 설정하지 않았습니다. 이 Mac의 내부 주소는 저장소에 적지 않습니다.
- 컨테이너는 루트에서 `npm ci`를 수행한 후 `npm --workspace miniapp run dev`를 사용합니다.
- 격리 Docker의 루트/워크스페이스 설치와 Vite 6 브라우저 번들을 검증했습니다. 실행 UI, SDK bridge, 광고·저장, 실제 토스 동작과 AIT 패키징/업로드는 검증하지 않았습니다.

루트 Next 앱의 `.next`나 사용자 데이터는 이 프리뷰 준비 과정에서 변경하지 않습니다.
