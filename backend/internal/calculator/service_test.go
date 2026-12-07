package calculator

import "testing"

func TestAdd(t *testing.T) {
	tests := []struct {
		a        float64
		b        float64
		expected float64
	}{
		{10, 5, 15},
		{-10, -5, -15},
		{2.5, 1.5, 4},
		{10, 0, 10},
	}

	for _, tt := range tests {
		result := Add(tt.a, tt.b)

		if result != tt.expected {
			t.Errorf("Add(%f, %f) = %f; expected %f",
				tt.a, tt.b, result, tt.expected)
		}
	}
}

func TestSubtract(t *testing.T) {
	tests := []struct {
		a        float64
		b        float64
		expected float64
	}{
		{10, 5, 5},
		{-10, -5, -5},
		{2.5, 1.5, 1},
		{10, 0, 10},
	}

	for _, tt := range tests {
		result := Subtract(tt.a, tt.b)

		if result != tt.expected {
			t.Errorf("Subtract(%f, %f) = %f; expected %f",
				tt.a, tt.b, result, tt.expected)
		}
	}
}

func TestMultiply(t *testing.T) {
	tests := []struct {
		a        float64
		b        float64
		expected float64
	}{
		{10, 5, 50},
		{-10, -5, 50},
		{2.5, 2, 5},
		{10, 0, 0},
	}

	for _, tt := range tests {
		result := Multiply(tt.a, tt.b)

		if result != tt.expected {
			t.Errorf("Multiply(%f, %f) = %f; expected %f",
				tt.a, tt.b, result, tt.expected)
		}
	}
}

func TestDivide(t *testing.T) {
	tests := []struct {
		a        float64
		b        float64
		expected float64
		wantErr  bool
	}{
		{10, 5, 2, false},
		{-10, -5, 2, false},
		{2.5, 1.5, 0, false},
		{10, 0, 0, true},
	}

	for _, tt := range tests {
		result, err := Divide(tt.a, tt.b)

		if (err != nil) != tt.wantErr {
			t.Errorf("Divide(%f, %f): error = %v, wantErr = %v",
				tt.a, tt.b, err, tt.wantErr)
			continue
		}

		if err == nil && tt.a == 2.5 && tt.b == 1.5 {
			expected := 2.5 / 1.5
			if result != expected {
				t.Errorf("Divide(%f, %f) = %f; expected %f",
					tt.a, tt.b, result, expected)
			}
			continue
		}

		if err == nil && result != tt.expected {
			t.Errorf("Divide(%f, %f) = %f; expected %f",
				tt.a, tt.b, result, tt.expected)
		}
	}
}
