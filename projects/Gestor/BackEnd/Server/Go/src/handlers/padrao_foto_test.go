package handlers

import (
	"image"
	"testing"
)

func TestFotoQuadrada(t *testing.T) {
	casos := []struct{ w, h int }{{2000, 1000}, {1000, 2000}, {800, 800}, {4000, 3000}}
	for _, c := range casos {
		img := image.NewRGBA(image.Rect(0, 0, c.w, c.h))
		for _, lado := range []int{1600, 800, 400} {
			out := fotoQuadrada(img, lado)
			if out.Bounds().Dx() != lado || out.Bounds().Dy() != lado {
				t.Fatalf("%dx%d -> %d: esperado %dx%d, obtido %v", c.w, c.h, lado, lado, lado, out.Bounds())
			}
		}
	}
}
