package handlers

import (
	"agency/ui"
	"fmt"
	"html/template"
	"io/fs"
	"log"
	"net/http"
	"path/filepath"
	"time"
)

var errorTemplate = `
  <html>
	  <body>
	    <h1>Error rendering template %s</h1>
	    <p>%s</p>
	  </body>
	</html>
`
func humandDate(t time.Time) string {
	return t.Format("02 Jan 2006 at 15:05")
}


var functions = template.FuncMap{
	"humandDate": humandDate,
}

type application struct {
	errorLog      *log.Logger
	infoLog       *log.Logger
	templateCache map[string]*template.Template
	debug bool
}

func NewApplication(i, e *log.Logger, t map[string]*template.Template, debug bool) *application {
	return &application{
		errorLog:      e,
		infoLog:       i,
		templateCache: t,
		debug: debug,
	}
}

func NewTemplateCache() (map[string]*template.Template, error) {
	cache := map[string]*template.Template{}

	pages, err := fs.Glob(ui.FS, "html/pages/*.html")
	if err != nil {
		return nil, err
	}

	for _, page := range pages {
		name := filepath.Base(page)

		patterns := []string{
			"html/base.html",
			"html/partials/*.html",
			page,
		}

		ts, err := template.New(name).Funcs(functions).ParseFS(ui.FS, patterns...)
		if err != nil {
			return nil, err
		}

		cache[name] = ts
	}

	return cache, nil

}

func (app *application) Routes() *http.ServeMux {

	staticFS, err := fs.Sub(ui.FS, "assets")
	if err != nil {
		log.Fatal("failed to load static files from embed")
	}

	mux := http.NewServeMux()
	mux.Handle("/assets/", http.StripPrefix("/assets/", http.FileServerFS(staticFS)))

	mux.HandleFunc("/", app.Home)
	return mux
}

func (app *application) renderTemplate(w http.ResponseWriter, status int, page string, data any) {
	ts, ok := app.templateCache[page]
	if !ok {
		err := fmt.Errorf("the template %s does not exists", page)
		app.serverError(w, err)
		return
	}
	w.WriteHeader(status)
	if err := ts.ExecuteTemplate(w, "base", data); err != nil {
		app.serverError(w, err)
		return
	}
}

func (app *application) Home(w http.ResponseWriter, r *http.Request) {
	app.renderTemplate(w, http.StatusOK,  "home.html", nil)
}
