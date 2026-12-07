package handler

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestCalculate(t *testing.T) {
	tests := []struct {
		name           string
		body           string
		expectedStatus int
		expectedResult float64
		wantError      bool
	}{
		{
			name:           "addition",
			body:           `{"operation":"add","a":10,"b":5}`,
			expectedStatus: http.StatusOK,
			expectedResult: 15,
		},
		{
			name:           "subtraction",
			body:           `{"operation":"subtract","a":10,"b":5}`,
			expectedStatus: http.StatusOK,
			expectedResult: 5,
		},
		{
			name:           "multiplication",
			body:           `{"operation":"multiply","a":10,"b":5}`,
			expectedStatus: http.StatusOK,
			expectedResult: 50,
		},
		{
			name:           "division",
			body:           `{"operation":"divide","a":10,"b":5}`,
			expectedStatus: http.StatusOK,
			expectedResult: 2,
		},
		{
			name:           "division by zero",
			body:           `{"operation":"divide","a":10,"b":0}`,
			expectedStatus: http.StatusBadRequest,
			wantError:      true,
		},
		{
			name:           "invalid JSON",
			body:           `{"operation":`,
			expectedStatus: http.StatusBadRequest,
			wantError:      true,
		},
		{
			name:           "unknown JSON field",
			body:           `{"operation":"add","a":10,"b":5,"unexpected":"value"}`,
			expectedStatus: http.StatusBadRequest,
			wantError:      true,
		},
		{
			name:           "multiple JSON objects",
			body:           `{"operation":"add","a":10,"b":5} {"operation":"multiply","a":2,"b":3}`,
			expectedStatus: http.StatusBadRequest,
			wantError:      true,
		},
	}

	h := &Handler{}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			req := httptest.NewRequest(
				http.MethodPost,
				"/api/v1/calculations",
				strings.NewReader(tt.body),
			)

			req.Header.Set("Content-Type", "application/json")

			rec := httptest.NewRecorder()

			h.Calculate(rec, req)

			if rec.Code != tt.expectedStatus {
				t.Fatalf(
					"status = %d; expected %d",
					rec.Code,
					tt.expectedStatus,
				)
			}

			var response struct {
				Operation string  `json:"operation"`
				Result    float64 `json:"result"`
				Error     string  `json:"error"`
			}

			if err := json.NewDecoder(rec.Body).Decode(&response); err != nil {
				t.Fatalf("could not decode response: %v", err)
			}

			if tt.wantError {
				if response.Error == "" {
					t.Error("expected an error message, got none")
				}
				return
			}

			if response.Result != tt.expectedResult {
				t.Errorf(
					"result = %f; expected %f",
					response.Result,
					tt.expectedResult,
				)
			}
		})
	}
}
