package main

import (
	"flag"
	"fmt"
)

const version = "0.1.0"

func main() {
	flag.Usage = func() {
		out := flag.CommandLine.Output()
		fmt.Fprintf(out, "\n  my-cli v%s\n\n", version)
		fmt.Fprintln(out, "Usage:")
		fmt.Fprintln(out, "  my-cli [options]")
		fmt.Fprintln(out, "\nOptions:")
		flag.PrintDefaults()
	}

	name := flag.String("name", "world", "name to greet")
	showVersion := flag.Bool("version", false, "show version number")
	flag.Parse()

	if *showVersion {
		fmt.Println(version)
		return
	}

	fmt.Printf("Hello, %s!\n", *name)
}
