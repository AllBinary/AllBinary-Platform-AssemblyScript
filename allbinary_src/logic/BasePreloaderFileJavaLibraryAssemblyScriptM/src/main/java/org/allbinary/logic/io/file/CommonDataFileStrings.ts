/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2026 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot 
 *   
 */
// Generated Code Do Not Modify
// package org.allbinary.logic.io.file

@global export class CommonDataFileStrings extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.io.file.CommonDataFileStrings";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CommonDataFileStrings.jclinitDone) return;
        const jsaved = JThrowable.take(); CommonDataFileStrings.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CommonDataFileStrings.jclinitDone = true;
        CommonDataFileStrings.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: CommonDataFileStrings | null = null;
    static get instance(): CommonDataFileStrings | null {
        CommonDataFileStrings.jclinit();
        return CommonDataFileStrings.jv_instance;
    }
    static set instance(value: CommonDataFileStrings | null) {
        CommonDataFileStrings.jclinit();
        CommonDataFileStrings.jv_instance = value;
    }
    static jclinit_instance(): void {
        CommonDataFileStrings.jv_instance = new CommonDataFileStrings().jinit_CommonDataFileStrings_0();
    }
    XML: string | null = null;
    _XML: string | null = null;
    JSON: string | null = null;
    _JSON: string | null = null;
    XSL: string | null = null;
    _XSL: string | null = null;
    JAVA: string | null = null;
    _JAVA: string | null = null;
    KT: string | null = null;
    _KT: string | null = null;
    TS: string | null = null;
    _TS: string | null = null;
    JS: string | null = null;
    _JS: string | null = null;
    CPP: string | null = null;
    _CPP: string | null = null;
    H: string | null = null;
    _H: string | null = null;
    PY: string | null = null;
    _PY: string | null = null;
    GO: string | null = null;
    _GO: string | null = null;
    CS: string | null = null;
    _CS: string | null = null;
    ADB: string | null = null;
    _ADB: string | null = null;
    ADS: string | null = null;
    _ADS: string | null = null;
    ADA: string | null = null;
    _ADA: string | null = null;
    RUST: string | null = null;
    _RUST: string | null = null;
    C: string | null = null;
    _C: string | null = null;
    CSHARP: string | null = null;
    _CSHARP: string | null = null;
    ERL: string | null = null;
    _ERL: string | null = null;
    HS: string | null = null;
    _HS: string | null = null;
    HX: string | null = null;
    _HX: string | null = null;
    LUA: string | null = null;
    _LUA: string | null = null;
    PAS: string | null = null;
    _PAS: string | null = null;
    ML: string | null = null;
    _ML: string | null = null;
    PL: string | null = null;
    _PL: string | null = null;
    RB: string | null = null;
    _RB: string | null = null;
    ZIG: string | null = null;
    _ZIG: string | null = null;
    PM: string | null = null;
    _PM: string | null = null;
    KTS: string | null = null;
    _KTS: string | null = null;
    CBL: string | null = null;
    _CBL: string | null = null;
    COB: string | null = null;
    _COB: string | null = null;
    F90: string | null = null;
    _F90: string | null = null;
    F: string | null = null;
    _F: string | null = null;
    DART: string | null = null;
    _DART: string | null = null;
    EX: string | null = null;
    _EX: string | null = null;
    EXS: string | null = null;
    _EXS: string | null = null;
    M: string | null = null;
    _M: string | null = null;
    SWIFT: string | null = null;
    _SWIFT: string | null = null;
    ASM: string | null = null;
    _ASM: string | null = null;
    S: string | null = null;
    _S: string | null = null;
    NIM: string | null = null;
    _NIM: string | null = null;
    VALA: string | null = null;
    _VALA: string | null = null;
    LISP: string | null = null;
    _LISP: string | null = null;
    RKT: string | null = null;
    _RKT: string | null = null;
    SCM: string | null = null;
    _SCM: string | null = null;
    AS: string | null = null;
    _AS: string | null = null;
    OBX: string | null = null;
    _OBX: string | null = null;
    SCALA: string | null = null;
    _SCALA: string | null = null;
    GROOVY: string | null = null;
    _GROOVY: string | null = null;
    JL: string | null = null;
    _JL: string | null = null;
    TCL: string | null = null;
    _TCL: string | null = null;
    WREN: string | null = null;
    _WREN: string | null = null;
    JANET: string | null = null;
    _JANET: string | null = null;
    GR: string | null = null;
    _GR: string | null = null;
    ELM: string | null = null;
    _ELM: string | null = null;
    KOTLIN: string | null = null;
    TYPESCRIPT: string | null = null;
    JAVASCRIPT: string | null = null;
    C_PLUS_PLUS: string | null = null;
    PYTHON: string | null = null;
    C_SHARP: string | null = null;
    RUST_NAME: string | null = null;
    RUBY: string | null = null;
    PERL: string | null = null;
    OBJECT_PASCAL: string | null = null;
    OCAML: string | null = null;
    HASKELL: string | null = null;
    HAXE: string | null = null;
    ERLANG: string | null = null;
    COBOL: string | null = null;
    FORTRAN: string | null = null;
    ELIXIR: string | null = null;
    OBJECTIVE_C: string | null = null;
    RACKET: string | null = null;
    SCHEME: string | null = null;
    ACTIONSCRIPT: string | null = null;
    OBERON_PLUS: string | null = null;
    JULIA: string | null = null;
    GRAIN: string | null = null;
    CPLUSPLUS: string | null = null;
    GOLANG: string | null = null;
    CSHARP_ALIAS: string | null = null;
    C23: string | null = null;
    PASCAL: string | null = null;
    OBJECT_PASCAL_ALIAS: string | null = null;
    OBJC: string | null = null;
    OBJECTIVE_C_ALIAS: string | null = null;
    ASSEMBLY: string | null = null;
    COMMON_LISP: string | null = null;
    OBERON: string | null = null;
    OBERON_PLUS_ALIAS: string | null = null;
    KT_SHORT_NAME: string | null = null;
    TS_SHORT_NAME: string | null = null;
    JS_SHORT_NAME: string | null = null;
    CPP_SHORT_NAME: string | null = null;
    PY_SHORT_NAME: string | null = null;
    GO_SHORT_NAME: string | null = null;
    CS_SHORT_NAME: string | null = null;
    ADA_SHORT_NAME: string | null = null;
    RUST_SHORT_NAME: string | null = null;
    LUA_SHORT_NAME: string | null = null;
    C_SHORT_NAME: string | null = null;
    ZIG_SHORT_NAME: string | null = null;
    RB_SHORT_NAME: string | null = null;
    PL_SHORT_NAME: string | null = null;
    PAS_SHORT_NAME: string | null = null;
    ML_SHORT_NAME: string | null = null;
    HS_SHORT_NAME: string | null = null;
    HX_SHORT_NAME: string | null = null;
    ERL_SHORT_NAME: string | null = null;
    CBL_SHORT_NAME: string | null = null;
    F90_SHORT_NAME: string | null = null;
    DART_SHORT_NAME: string | null = null;
    EX_SHORT_NAME: string | null = null;
    OBJC_SHORT_NAME: string | null = null;
    SWIFT_SHORT_NAME: string | null = null;
    ASM_SHORT_NAME: string | null = null;
    NIM_SHORT_NAME: string | null = null;
    VALA_SHORT_NAME: string | null = null;
    LISP_SHORT_NAME: string | null = null;
    RKT_SHORT_NAME: string | null = null;
    SCM_SHORT_NAME: string | null = null;
    AS_SHORT_NAME: string | null = null;
    OBX_SHORT_NAME: string | null = null;
    SCALA_SHORT_NAME: string | null = null;
    GROOVY_SHORT_NAME: string | null = null;
    JL_SHORT_NAME: string | null = null;
    TCL_SHORT_NAME: string | null = null;
    WREN_SHORT_NAME: string | null = null;
    JANET_SHORT_NAME: string | null = null;
    GR_SHORT_NAME: string | null = null;
    ELM_SHORT_NAME: string | null = null;
    UNCRYPTED_EXTENSION: string | null = null;
    ENCRYPTED_EXTENSION: string | null = null;

    jfields_CommonDataFileStrings(): void {
    this.XML = "xml";
    this._XML = ".xml";
    this.JSON = "json";
    this._JSON = ".json";
    this.XSL = "xsl";
    this._XSL = ".xsl";
    this.JAVA = "java";
    this._JAVA = ".java";
    this.KT = "kt";
    this._KT = ".kt";
    this.TS = "ts";
    this._TS = ".ts";
    this.JS = "js";
    this._JS = ".js";
    this.CPP = "cpp";
    this._CPP = ".cpp";
    this.H = "h";
    this._H = ".h";
    this.PY = "py";
    this._PY = ".py";
    this.GO = "go";
    this._GO = ".go";
    this.CS = "cs";
    this._CS = ".cs";
    this.ADB = "adb";
    this._ADB = ".adb";
    this.ADS = "ads";
    this._ADS = ".ads";
    this.ADA = "ada";
    this._ADA = ".ada";
    this.RUST = "rs";
    this._RUST = ".rs";
    this.C = "c";
    this._C = ".c";
    this.CSHARP = "cs";
    this._CSHARP = ".cs";
    this.ERL = "erl";
    this._ERL = ".erl";
    this.HS = "hs";
    this._HS = ".hs";
    this.HX = "hx";
    this._HX = ".hx";
    this.LUA = "lua";
    this._LUA = ".lua";
    this.PAS = "pas";
    this._PAS = ".pas";
    this.ML = "ml";
    this._ML = ".ml";
    this.PL = "pl";
    this._PL = ".pl";
    this.RB = "rb";
    this._RB = ".rb";
    this.ZIG = "zig";
    this._ZIG = ".zig";
    this.PM = "pm";
    this._PM = ".pm";
    this.KTS = "kts";
    this._KTS = ".kts";
    this.CBL = "cbl";
    this._CBL = ".cbl";
    this.COB = "cob";
    this._COB = ".cob";
    this.F90 = "f90";
    this._F90 = ".f90";
    this.F = "f";
    this._F = ".f";
    this.DART = "dart";
    this._DART = ".dart";
    this.EX = "ex";
    this._EX = ".ex";
    this.EXS = "exs";
    this._EXS = ".exs";
    this.M = "m";
    this._M = ".m";
    this.SWIFT = "swift";
    this._SWIFT = ".swift";
    this.ASM = "asm";
    this._ASM = ".asm";
    this.S = "s";
    this._S = ".s";
    this.NIM = "nim";
    this._NIM = ".nim";
    this.VALA = "vala";
    this._VALA = ".vala";
    this.LISP = "lisp";
    this._LISP = ".lisp";
    this.RKT = "rkt";
    this._RKT = ".rkt";
    this.SCM = "scm";
    this._SCM = ".scm";
    this.AS = "as";
    this._AS = ".as";
    this.OBX = "obx";
    this._OBX = ".obx";
    this.SCALA = "scala";
    this._SCALA = ".scala";
    this.GROOVY = "groovy";
    this._GROOVY = ".groovy";
    this.JL = "jl";
    this._JL = ".jl";
    this.TCL = "tcl";
    this._TCL = ".tcl";
    this.WREN = "wren";
    this._WREN = ".wren";
    this.JANET = "janet";
    this._JANET = ".janet";
    this.GR = "gr";
    this._GR = ".gr";
    this.ELM = "elm";
    this._ELM = ".elm";
    this.KOTLIN = "kotlin";
    this.TYPESCRIPT = "typescript";
    this.JAVASCRIPT = "javascript";
    this.C_PLUS_PLUS = "c++";
    this.PYTHON = "python";
    this.C_SHARP = "c#";
    this.RUST_NAME = "rust";
    this.RUBY = "ruby";
    this.PERL = "perl";
    this.OBJECT_PASCAL = "objectpascal";
    this.OCAML = "ocaml";
    this.HASKELL = "haskell";
    this.HAXE = "haxe";
    this.ERLANG = "erlang";
    this.COBOL = "cobol";
    this.FORTRAN = "fortran";
    this.ELIXIR = "elixir";
    this.OBJECTIVE_C = "objective-c";
    this.RACKET = "racket";
    this.SCHEME = "scheme";
    this.ACTIONSCRIPT = "actionscript";
    this.OBERON_PLUS = "oberon+";
    this.JULIA = "julia";
    this.GRAIN = "grain";
    this.CPLUSPLUS = "cplusplus";
    this.GOLANG = "golang";
    this.CSHARP_ALIAS = "csharp";
    this.C23 = "c23";
    this.PASCAL = "pascal";
    this.OBJECT_PASCAL_ALIAS = "object pascal";
    this.OBJC = "objc";
    this.OBJECTIVE_C_ALIAS = "objectivec";
    this.ASSEMBLY = "assembly";
    this.COMMON_LISP = "common lisp";
    this.OBERON = "oberon";
    this.OBERON_PLUS_ALIAS = "oberonplus";
    this.KT_SHORT_NAME = "Kt";
    this.TS_SHORT_NAME = "Ts";
    this.JS_SHORT_NAME = "Js";
    this.CPP_SHORT_NAME = "Cpp";
    this.PY_SHORT_NAME = "Py";
    this.GO_SHORT_NAME = "Go";
    this.CS_SHORT_NAME = "Cs";
    this.ADA_SHORT_NAME = "Ada";
    this.RUST_SHORT_NAME = "Rust";
    this.LUA_SHORT_NAME = "Lua";
    this.C_SHORT_NAME = "C";
    this.ZIG_SHORT_NAME = "Zig";
    this.RB_SHORT_NAME = "Rb";
    this.PL_SHORT_NAME = "Pl";
    this.PAS_SHORT_NAME = "Pas";
    this.ML_SHORT_NAME = "Ml";
    this.HS_SHORT_NAME = "Hs";
    this.HX_SHORT_NAME = "Hx";
    this.ERL_SHORT_NAME = "Erl";
    this.CBL_SHORT_NAME = "Cbl";
    this.F90_SHORT_NAME = "F90";
    this.DART_SHORT_NAME = "Dart";
    this.EX_SHORT_NAME = "Ex";
    this.OBJC_SHORT_NAME = "ObjC";
    this.SWIFT_SHORT_NAME = "Swift";
    this.ASM_SHORT_NAME = "Asm";
    this.NIM_SHORT_NAME = "Nim";
    this.VALA_SHORT_NAME = "Vala";
    this.LISP_SHORT_NAME = "Lisp";
    this.RKT_SHORT_NAME = "Rkt";
    this.SCM_SHORT_NAME = "Scm";
    this.AS_SHORT_NAME = "As";
    this.OBX_SHORT_NAME = "Obx";
    this.SCALA_SHORT_NAME = "Scala";
    this.GROOVY_SHORT_NAME = "Groovy";
    this.JL_SHORT_NAME = "Jl";
    this.TCL_SHORT_NAME = "Tcl";
    this.WREN_SHORT_NAME = "Wren";
    this.JANET_SHORT_NAME = "Janet";
    this.GR_SHORT_NAME = "Gr";
    this.ELM_SHORT_NAME = "Elm";
    this.UNCRYPTED_EXTENSION = this.XML;
    this.ENCRYPTED_EXTENSION = "abd";
    }

    jinit_CommonDataFileStrings_0(): CommonDataFileStrings {
        super.jinit_JObject_0();
        this.jfields_CommonDataFileStrings();
        return this;
    }
    

    static getInstance(): CommonDataFileStrings | null {
        return CommonDataFileStrings.instance;
    }
}

