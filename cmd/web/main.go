package main

import (
	"agency/internal/handlers"
	"flag"
	"fmt"
	"log"
	"net/http"
	"os"
	"os/exec"
	"runtime"
	"time"
)

func openBrowser(url string) {
	// wait briefly for server to be ready before opening
	time.Sleep(500 * time.Millisecond)

	var cmd *exec.Cmd

	switch runtime.GOOS {
	case "windows":
		cmd = exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
	case "darwin":
		cmd = exec.Command("open", url)
	case "linux":
		cmd = exec.Command("xdg-open", url)
	default:
		fmt.Printf("Cannot open browser on OS: %s\n", runtime.GOOS)
		return
	}

	if err := cmd.Start(); err != nil {
		fmt.Printf("Failed to open browser: %s\n", err)
	}
}

func main() {
	addr := flag.String("addr", ":8080", "HTTP network address")
	open := flag.Bool("open", false, "Auto open browser on start")
	flag.Parse()

	infoLog := log.New(os.Stdout, "INFO\t", log.Ldate|log.Ltime)
	errorLog := log.New(os.Stderr, "ERROR\t", log.Ldate|log.Ltime|log.Lshortfile)

	templateCache, err := handlers.NewTemplateCache()
	if err != nil {
		errorLog.Fatal(err)
	}

	app := handlers.NewApplication(infoLog, errorLog, templateCache, true)

	srv := &http.Server{
		Addr:     *addr,
		ErrorLog: errorLog,
		Handler:  app.Routes(),
	}

	url := fmt.Sprintf("http://localhost%s", *addr)
	infoLog.Printf("Starting server on %s...", *addr)

	// open browser if flag is set
	if *open {
		go openBrowser(url)
	}

	if err := srv.ListenAndServe(); err != nil {
		errorLog.Fatal(err)
	}
}
