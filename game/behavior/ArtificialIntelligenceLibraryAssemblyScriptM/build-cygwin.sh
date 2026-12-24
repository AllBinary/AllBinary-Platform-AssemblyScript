#!/usr/bin/env bash

# Compiles the AssemblyScript sources the AssemblyScript converter generated with asc. Every class is @global so the hand
# written runtime, the AssemblyScript sources of the dependencies (META-INF/assemblyscript/src of their jars), and this
# project are copied to one tree and an entry file imports every file. asc compiles only what the entry reaches, so the
# jcheck transform (next to asc in C:/assemblyscript) compiles every function, method, and constructor of this project and
# the runtime. This project's sources are written to <output>/src.
# Check strength (12-09, Teal/C3/Tcl precedent): asc emits a wasm (no --noEmit) whose entry
# (AssemblyScriptStaticInitializerRunGenerator) exports a run of the static initializer of every project class (jclinit
# and every static field initializer); node runs it with the standard library host imports (jrun.mjs). A Java throwable an
# initializer leaves is reported and the run goes on; an abort, unreachable or other wasm trap, an unknown host import, a
# crash, a non-zero exit, a timeout (AS_RUN_TIMEOUT, default 600 s), a non-zero asc exit, or a last line other than
# "AssemblyScript static initializers run: N (K left an exception)" with the generator's N fails the project.
# Arguments: source_dir output_dir object_dir dependency_dir runtime_dir compiler "flags" artifactId fail_on_error

set -uo pipefail

export PATH="/usr/local/bin:/usr/bin:/bin:$PATH"

source_dir="$(cygpath -u "$1")"
output_dir="$(cygpath -u "$2")"
object_dir="$(cygpath -u "$3")"
dependency_dir="$(cygpath -u "$4")"
runtime_dir="$(cygpath -u "$5")"
compiler="$(cygpath -m "$6")"
read -r -a compiler_flags <<< "$7"
artifact="$8"
fail_on_error="${9:-true}"

if [ ! -d "$source_dir" ]; then
    echo "No AssemblyScript sources: $source_dir"
    exit 0
fi

transform="$(dirname "$(dirname "$(dirname "$(dirname "$compiler")")")")/jcheck-transform.mjs"

rm -rf "$output_dir" "$object_dir"
tree="$object_dir/tree"
mkdir -p "$output_dir/src" "$tree"
cp -R "$source_dir/." "$output_dir/src/"
cp -R "$runtime_dir/." "$tree/"
if [ -d "$dependency_dir/src" ]; then
    cp -R "$dependency_dir/src/." "$tree/"
fi
cp -R "$source_dir/." "$tree/"

# A Windows program can not open a path over 260 characters, which a deep project folder plus a deep package reaches,
# so the check runs in a short temporary copy of the tree
short_tree="$(mktemp -d /tmp/ascXXXXXX)"
# AS_KEEP_TREE=<dir> (diagnosis only): the checked tree is copied there at the end
trap '[ -n "${AS_KEEP_TREE:-}" ] && mkdir -p "$AS_KEEP_TREE" && cp -R "$short_tree/." "$AS_KEEP_TREE/"; rm -rf "$short_tree"' EXIT
cp -R "$tree/." "$short_tree/"
cd "$short_tree" || exit 1

# The files asc compiles completely: this project and the runtime (a dependency is checked by its own build)
checked="$object_dir/checked-files.txt"
( cd "$source_dir" && find . -name '*.ts' ; cd "$runtime_dir" && find . -name '*.ts' ) | sed 's|^\./||; s|\.ts$||' | sort -u > "$checked"

# A class of a dependency's optional dependency (not transitive in Maven, like TsUtil) is taken from the AssemblyScript
# jars installed in the local Maven repository when this project uses it
local_repository="$(sed -n 's:.*<localRepository>\([^<]*\)</localRepository>.*:\1:p' "${USERPROFILE:-$HOME}/.m2/settings.xml" 2>/dev/null | head -1)"
[ -z "$local_repository" ] && local_repository="${USERPROFILE:-$HOME}/.m2/repository"
local_repository="$(cygpath -u "$local_repository")"
# Check strength 2 (12-09): a build run with mvn -s <settings> installs into another local repository than the one of
# ~/.m2/settings.xml; AS_LOCAL_REPOSITORY names it, and its jars come first (the ~/.m2 jars can be from an older
# conversion: TouchJ2ME of g:/.m2 called getMotionGestureRecognizer that the current AllMotionRecognizer does not have)
build_repository=""
if [ -n "${AS_LOCAL_REPOSITORY:-}" ] && [ -d "$(cygpath -u "$AS_LOCAL_REPOSITORY")" ]; then
    build_repository="$(cygpath -u "$AS_LOCAL_REPOSITORY")"
    [ "$build_repository" = "$local_repository" ] && build_repository=""
fi
jar_index="$object_dir/assemblyscript-jar-index.txt"

count="$(find "$source_dir" -name '*.ts' | wc -l)"
echo "AssemblyScript sources: $count"
check="jcheck_entry.ts"
generator="G:/mnt/bc/mydev/work/allbinary_src/JavaAsXmlToLanguageLibraryM/src/main/java/org/allbinary/converter/assemblyscript/AssemblyScriptStaticInitializerRunGenerator.java"
run_timeout="${AS_RUN_TIMEOUT:-600}"
case "$run_timeout" in ''|*[!0-9]*) run_timeout=600;; esac
asc_status=1
generator_status=1
generated=""
run_check() {
    # The entry: imports (the runtime first: its globals are declared before a static initializer of a converted class
    # uses them, then every file of the tree) and the static initializer run of every project class
    generated="$(java -Xmx512m "$generator" "$check" "$(cygpath -m "$runtime_dir")" "$(cygpath -m "$source_dir")" . jrun.mjs jclinit-names.txt 2>&1 | tr -d '\r')"
    generator_status=$?
    # Plain text without colors or carriage returns, so the locations of the errors are found
    JCHECK_ONLY_FILE="$(cygpath -m "$checked")" node "$compiler" "$check" --transform "$transform" --outFile jcheck.wasm --debug --noColors "${compiler_flags[@]}" > asc.log 2>&1
    asc_status=$?
    output="$(tr -d '\r\033' < asc.log)"
}

build_jar_index() {
    [ -f "$jar_index" ] && return
    # The entry list of each jar is kept in /tmp/assemblyscript-jar-entries under the jar's path, modification time and size
    # (an unzip and a sed per jar took most of this index, about 230 jars), so only a new or changed jar is listed
    # again. The jars are in the order find gives, as before.
    jar_entries_cache="/tmp/assemblyscript-jar-entries"
    mkdir -p "$jar_entries_cache"
    # Check strength (12-09): after the AllBinary jars also the microemu 2.0.4 for-polyglot jars (lcdui Canvas, Gauge,
    # CommandListener, media Player of a dependency's optional microemu dependency; the root and the integration
    # consumers use 2.0.4)
    # Check strength 3 (12-23): the jars of AS_LOCAL_REPOSITORY are listed in the find order of the local repository (a
    # fresh repository is enumerated in another order than an old one, and the first jar with a class wins: TouchJ2ME took
    # TouchButton of NoTouchButton before TouchButtonRecognizer of TouchButton); its jars the local repository lacks follow.
    # Each AS_LOCAL_REPOSITORY jar takes the place of the same jar in that order, so a local jar it does not have keeps its
    # place (PolyglotOnly's TsUtil, which has equalsNotstring and gc, stays before TempBase's); the replaced local jars come last
    list_jars() {
        find "$1/org/allbinary" -name '*AssemblyScript-*.jar' ! -name '*-sources.jar' -printf 'org/allbinary/%P\t%p\t%T@\t%s\n' 2>/dev/null
        find "$1/org/microemu" -name '*-for-polyglotAssemblyScript-2.0.4.jar' -printf 'org/microemu/%P\t%p\t%T@\t%s\n' 2>/dev/null
    }
    local_jars="$object_dir/assemblyscript-local-jars.txt"
    build_jars="$object_dir/assemblyscript-build-jars.txt"
    list_jars "$local_repository" > "$local_jars"
    { if [ -n "$build_repository" ]; then
        list_jars "$build_repository" > "$build_jars"
        declare -A built_jars=()
        while IFS=$'\t' read -r relative rest; do built_jars["$relative"]="$rest"; done < "$build_jars"
        declare -A replaced_jars=()
        while IFS=$'\t' read -r relative rest; do
            if [ -n "${built_jars[$relative]+x}" ]; then
                printf '%s\n' "${built_jars[$relative]}"; unset "built_jars[$relative]"; replaced_jars["$relative"]=1
            else
                printf '%s\n' "$rest"
            fi
        done < "$local_jars"
        while IFS=$'\t' read -r relative rest; do
            [ -n "${built_jars[$relative]+x}" ] && printf '%s\n' "$rest"
        done < "$build_jars"
        while IFS=$'\t' read -r relative rest; do
            [ -n "${replaced_jars[$relative]+x}" ] && printf '%s\n' "$rest"
        done < "$local_jars"
      else
        while IFS=$'\t' read -r relative rest; do printf '%s\n' "$rest"; done < "$local_jars"
      fi ; } | while IFS=$'\t' read -r jar modified size; do
        # Check strength 2 (12-09): the key is the path inside the local repository (the whole path made names over 255
        # characters, "File name too long", and that jar's classes were missing from the index); a still long key is
        # replaced by its md5
        key="${jar#"$local_repository"/}"
        [ -n "$build_repository" ] && key="${key#"$build_repository"/}"
        key="${key////_}"
        key="${key//:/_}"
        if [ "${#key}" -gt 180 ]; then
            key="$(printf '%s' "$key" | md5sum)"
            key="${key%% *}"
        fi
        listing="$jar_entries_cache/${key}_${modified}_$size.txt"
        if [ ! -f "$listing" ]; then
            unzip -Z1 "$jar" > "$listing.$$" 2>/dev/null
            mv "$listing.$$" "$listing"
        fi
        printf '%s\t%s\n' "$jar" "$listing"
    done | awk -F'\t' '{ while ((getline entry < $2) > 0) { if (entry ~ /^META-INF\/assemblyscript\/src\/.*\.ts$/) print substr(entry, 29) " " $1 } close($2) }' > "$jar_index"
}

# take_module "<module path> <jar>": takes one file of the jar index into the tree; found=1 when it is new
take_module() {
    local line="$1"
    module="${line%% *}"
    jar="${line#* }"
    [ -f "$module" ] && return
    mkdir -p "$(dirname "$module")"
    unzip -p "$jar" "META-INF/assemblyscript/src/$module" > "$module"
    echo "AssemblyScript module from $(basename "$jar"): $module"
    # Check strength (12-09): files taken from jars stay consistent: a file taken earlier from another jar that this
    # jar also has is taken again from this jar (NullGL10 of OpenGLJ2MENone implements its own GL10, not the GL10 of
    # TempMIDP that the first pass took)
    if [ -f "$object_dir/taken-from-jars.txt" ]; then
        while IFS=$'\t' read -r taken taken_jar; do
            [ "$taken_jar" = "$jar" ] && continue
            grep -qxF "$taken $jar" "$jar_index" || continue
            unzip -p "$jar" "META-INF/assemblyscript/src/$taken" > "$taken"
            echo "AssemblyScript module from $(basename "$jar") (with $module): $taken"
        done < "$object_dir/taken-from-jars.txt"
    fi
    printf '%s\t%s\n' "$module" "$jar" >> "$object_dir/taken-from-jars.txt"
    printf '%s %s\n' "$module" "$jar" >> "$object_dir/tried-jars.txt"
    found=1
}

# Check strength 2 (12-09): take_alternative <path.ts>: a file taken from a jar that does not compile here is taken from
# the next jar that has it (a platform variant: TouchJ2ME of TouchJ2MEJavaLibrary calls getMotionGestureRecognizer, which the
# AllMotionRecognizer of NoTouchButton in GameJ2ME's tree lacks; TouchJ2MENone's TouchJ2ME compiles); found=1 when taken
take_alternative() {
    local file="$1" line candidate_jar
    grep -q "^$file"$'\t' "$object_dir/taken-from-jars.txt" 2>/dev/null || return
    while IFS= read -r line; do
        candidate_jar="${line#* }"
        grep -qxF "$file $candidate_jar" "$object_dir/tried-jars.txt" 2>/dev/null && continue
        unzip -p "$candidate_jar" "META-INF/assemblyscript/src/$file" > "$file"
        echo "AssemblyScript module from $(basename "$candidate_jar") (alternative, the earlier one did not compile): $file"
        printf '%s\t%s\n' "$file" "$candidate_jar" >> "$object_dir/taken-from-jars.txt"
        printf '%s %s\n' "$file" "$candidate_jar" >> "$object_dir/tried-jars.txt"
        found=1
        return
    done < <(grep "^${file%.ts}\.ts " "$jar_index")
}

take_missing_names() {
    # Check strength (12-09): up to 12 passes (was 3): a missing class of a dependency's optional dependency can need a
    # chain of files (GameConfiguration ChangedGameFeatureListener -> BaseChangedGameFeatureListener ...); the old check
    # ignored the dependency errors left after 3 passes, the wasm emit can not
    for pass in 1 2 3 4 5 6 7 8 9 10 11 12; do
        missing="$(echo "$output" | sed -n "s/.*Cannot find name '\([A-Za-z0-9_]*\)'.*/\1/p" | sort -u)"
        [ -z "$missing" ] && break
        build_jar_index
        found=0
        while IFS= read -r name; do
            line="$(grep -m1 "/$name\.ts " "$jar_index")"
            [ -z "$line" ] && continue
            take_module "$line"
        done <<< "$missing"
        [ "$found" = "0" ] && break
        run_check
    done
}

# Check strength 2 (12-09): asc does not always say "Cannot find name" for a class a dependency file uses but the tree
# lacks (a class of that dependency's own optional dependency): URLGLOBALS in a call argument gave TS1140 "Type argument
# expected" (ClientInfoLicensing, LicenseInitInfoUtil), the ABHashtable return type of a static getter crashed the
# resolver (ImageJ2ME, Feature.add). The converter writes every import as a "// import a.b.C" line, so the imports of the
# given files (all tree files when none) that the tree lacks are taken from the jars like a missing name above.
take_missing_imports() {
    build_jar_index
    found=0
    local imports
    # (no "$" anchor: the converted files have CRLF line ends and Cygwin grep keeps the carriage return)
    if [ "$#" -gt 0 ]; then
        imports="$(grep -h -o -E '^// import [A-Za-z0-9_.]+' "$@" 2>/dev/null | sort -u)"
    else
        imports="$(grep -r -h -o -E '^// import [A-Za-z0-9_.]+' --include='*.ts' . 2>/dev/null | sort -u)"
    fi
    while IFS= read -r import; do
        [ -z "$import" ] && continue
        local path="${import#// import }"
        path="${path//.//}.ts"
        [ -f "$path" ] && continue
        line="$(grep -m1 "^${path%.ts}\.ts " "$jar_index")"
        [ -z "$line" ] && continue
        take_module "$line"
    done <<< "$imports"
    # A class of the same package has no import line (URLGLOBALS uses UrlGlobalsInterface and AppUrlGlobals of
    # org.allbinary.globals): the jar files of each given file's package whose class name the file uses as a word
    local file
    for file in "$@"; do
        local package="${file%/*}"
        [ "$package" = "$file" ] && continue
        while IFS= read -r line; do
            local module="${line%% *}"
            local rest="${module#"$package"/}"
            case "$rest" in */*) continue;; esac
            [ -f "$module" ] && continue
            grep -qw "${rest%.ts}" "$file" || continue
            take_module "$line"
        done < <(grep -F "$package/" "$jar_index" | grep "^${package}/")
    done
}

run_check
take_missing_names
if [ "$generator_status" != "0" ]; then
    echo "$generated"
    echo "AssemblyScript entry generator failed (exit $generator_status)"
    echo "AssemblyScript build failed: $artifact" >&2
    [ "$fail_on_error" = "true" ] && exit 1
    exit 0
fi
echo "$generated"

# Only the errors of this project's files and the runtime count
collect_errors() {
    errors="$(echo "$output" | awk '/^ERROR / { if (message != "") print message; message = $0; next }
        / in [^ ]*\.ts\([0-9]+,[0-9]+\)[ ]*$/ && message != "" { location = $0; sub(/.* in /, "", location); sub(/[ ]*$/, "", location); print message " @ " location; message = ""; next }
        END { if (message != "") print message }')"
    problems=""
    dependency_errors=""
    while IFS= read -r line; do
        [ -z "$line" ] && continue
        file="$(echo "$line" | sed -n 's/.* @ \(.*\)\.ts([0-9]*,[0-9]*)$/\1/p')"
        if [ -z "$file" ] || grep -qxF "$file" "$checked"; then
            problems="$problems$line"$'\n'
        else
            dependency_errors="$dependency_errors$file"$'\t'"$line"$'\n'
        fi
    done <<< "$errors"
}
collect_errors
# Check strength 2 (12-09): before a dependency file is left out (below), the classes it imports that the tree lacks are
# taken from the jars; after an asc crash without an error of a checked file, the missing imports of every tree file
import_pass=0
while [ -z "$problems" ] && [ "$asc_status" != "0" ] && [ "$import_pass" -lt 12 ]; do
    import_pass=$((import_pass + 1))
    error_files=()
    while IFS=$'\t' read -r file line; do
        [ -n "$file" ] && [ -f "$file.ts" ] && error_files+=("$file.ts")
    done <<< "$dependency_errors"
    if [ "${#error_files[@]}" -gt 0 ]; then
        found=0
        for error_file in "${error_files[@]}"; do
            take_alternative "$error_file"
        done
        [ "$found" = "0" ] && take_missing_imports "${error_files[@]}"
    elif [ -z "$dependency_errors" ]; then
        # An asc crash: the files of the functions jcheck-transform.mjs names ("JDIAG while compiling: a > b"), innermost
        # (the crashing one) last; all tree files when none is named or they import nothing missing
        crash_files=()
        stack_line="$(echo "$output" | grep -m1 '^JDIAG while compiling: ')"
        stack_line="${stack_line#JDIAG while compiling: }"
        while [ -n "$stack_line" ]; do
            function_name="${stack_line##* > }"
            if [ "$function_name" = "$stack_line" ]; then stack_line=""; else stack_line="${stack_line% > *}"; fi
            crash_file="${function_name%/*}.ts"
            [ -f "$crash_file" ] && crash_files+=("$crash_file")
        done
        found=0
        [ "${#crash_files[@]}" -gt 0 ] && take_missing_imports "${crash_files[@]}"
        [ "$found" = "0" ] && take_missing_imports
    else
        break
    fi
    [ "$found" = "0" ] && break
    run_check
    take_missing_names
    collect_errors
done
# Check strength (12-09): asc now has to emit the wasm, so a dependency file that does not compile (it uses a class of an
# optional dependency of its own module that Maven does not add here, e.g. lcdui Canvas) can no longer just be ignored as
# before. Such a file is left out of the tree (Tcl "optional dependency" precedent) and asc runs again (at most 8 times).
# If this project or the runtime uses a class of a left out file, asc reports it in a checked file and the project fails.
drop_pass=0
while [ -z "$problems" ] && [ "$asc_status" != "0" ] && [ -n "$dependency_errors" ] && [ "$drop_pass" -lt 8 ]; do
    drop_pass=$((drop_pass + 1))
    dropped=0
    while IFS=$'\t' read -r file line; do
        [ -z "$file" ] && continue
        [ -f "$file.ts" ] || continue
        mkdir -p "$object_dir/left-out/$(dirname "$file")"
        mv "$file.ts" "$object_dir/left-out/$file.ts"
        echo "AssemblyScript optional dependency file left out: $file.ts (${line%% @ *})"
        dropped=$((dropped + 1))
    done <<< "$dependency_errors"
    [ "$dropped" = "0" ] && break
    run_check
    collect_errors
done
failed=false
if [ -n "$problems" ]; then
    printf '%s' "$problems"
    failed=true
elif [ "$asc_status" != "0" ]; then
    # An error of a dependency file (not counted above) or a crash of asc: no wasm is emitted
    echo "$output" | grep -E '^ERROR |^ +in |Error|error' | head -40
    echo "AssemblyScript asc failed: exit $asc_status"
    failed=true
elif [ ! -s jcheck.wasm ]; then
    echo "AssemblyScript asc failed: no jcheck.wasm"
    failed=true
fi
if [ "$failed" = "false" ]; then
    echo "AssemblyScript compiled: $artifact"
    expected="${generated##*: }"
    run="$(timeout "$run_timeout" node jrun.mjs jcheck.wasm jclinit-names.txt 2> jrun.err | tr -d '\r')"
    run_status=$?
    echo "$run" | grep -E '^AssemblyScript ' | grep -v '^AssemblyScript static initializers to run: '
    last="${run##*$'\n'}"
    if [ "$run_status" != "0" ]; then
        echo "$run" | grep -v -E '^AssemblyScript ' | tail -10
        tail -10 jrun.err
        [ "$run_status" = "124" ] && echo "AssemblyScript run failed: timeout after $run_timeout s"
        echo "AssemblyScript run failed: exit $run_status"
        failed=true
    elif [[ ! "$last" =~ ^AssemblyScript\ static\ initializers\ run:\ ([0-9]+)\ \(([0-9]+)\ left\ an\ exception\)$ ]] || [ "${BASH_REMATCH[1]}" != "$expected" ]; then
        echo "AssemblyScript run failed: the final line is not \"AssemblyScript static initializers run: $expected (K left an exception)\": $last"
        failed=true
    fi
fi
if [ "$failed" = "false" ]; then
    echo "AssemblyScript checked: $artifact"
    exit 0
fi
echo "AssemblyScript build failed: $artifact" >&2
if [ "$fail_on_error" = "true" ]; then
    exit 1
fi
exit 0
