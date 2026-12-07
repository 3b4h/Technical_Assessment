
# Build stage
FROM golang:1.27-alpine AS builder

WORKDIR /app

COPY go.mod ./
RUN go mod download

COPY . .

RUN CGO_ENABLED=0 GOOS=linux go build -o calculator-api ./cmd/api

# Runtime stage
FROM alpine:3.22

WORKDIR /app

COPY --from=builder /app/calculator-api .

EXPOSE 8080

CMD ["./calculator-api"]

