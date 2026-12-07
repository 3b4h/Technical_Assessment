package handler

import (
	"encoding/json"
	"io"
	"net/http"

	"github.com/3b4h/fullstack_calculator/backend/internal/calculator"
)

type CalculationRequest struct {
	Operation string   `json:"operation"`
	A         *float64 `json:"a"`
	B         *float64 `json:"b"`
}

type CalculationResponse struct {
	Operation string  `json:"operation"`
	Result    float64 `json:"result"`
}

type Handler struct{}

func writeJSON(w http.ResponseWriter, status int, data any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}

func (h *Handler) Calculate(w http.ResponseWriter, r *http.Request) {
	var request CalculationRequest

	decoder := json.NewDecoder(r.Body)
	decoder.DisallowUnknownFields()

	if err := decoder.Decode(&request); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"error": "Invalid JSON payload",
		})
		return
	}

	if err := decoder.Decode(&struct{}{}); err != io.EOF {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"error": "Request body must contain only one JSON object",
		})
		return
	}

	if request.A == nil || request.B == nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"error": "Both operands 'a' and 'b' are required",
		})
		return
	}

	var result float64
	var err error

	switch request.Operation {
	case "add":
		result = calculator.Add(*request.A, *request.B)

	case "subtract":
		result = calculator.Subtract(*request.A, *request.B)

	case "multiply":
		result = calculator.Multiply(*request.A, *request.B)

	case "divide":
		result, err = calculator.Divide(*request.A, *request.B)

	default:
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"error": "Unsupported operation",
		})
		return
	}

	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"error": err.Error(),
		})
		return
	}

	writeJSON(w, http.StatusOK, CalculationResponse{
		Operation: request.Operation,
		Result:    result,
	})
}
