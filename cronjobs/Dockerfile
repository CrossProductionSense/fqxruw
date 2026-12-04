# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
FROM python:3.15
RUN apt-get update && \
    apt-get install -y libpq-dev && \
    rm -rf /var/lib/apt/lists/*

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/
COPY . /app/
WORKDIR /app
RUN uv sync --frozen --no-cache --compile-bytecode
STOPSIGNAL SIGTERM
ENTRYPOINT ["/app/.venv/bin/python", "-m", "cronjobs.main"]
