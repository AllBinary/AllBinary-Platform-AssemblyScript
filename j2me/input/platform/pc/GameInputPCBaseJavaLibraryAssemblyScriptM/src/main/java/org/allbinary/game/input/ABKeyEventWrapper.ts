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
// package org.allbinary.game.input
// import java.awt.event.KeyEvent
// import jsinterop.annotations.JsType

@global export class ABKeyEventWrapper extends JObject {

    jclassName(): string {
        return "org.allbinary.game.input.ABKeyEventWrapper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ABKeyEventWrapper.jclinitDone) return;
        const jsaved = JThrowable.take(); ABKeyEventWrapper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ABKeyEventWrapper.jclinitDone = true;
        ABKeyEventWrapper.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ABKeyEventWrapper | null = null;
    static get instance(): ABKeyEventWrapper | null {
        ABKeyEventWrapper.jclinit();
        return ABKeyEventWrapper.jv_instance;
    }
    static set instance(value: ABKeyEventWrapper | null) {
        ABKeyEventWrapper.jclinit();
        ABKeyEventWrapper.jv_instance = value;
    }
    static jclinit_instance(): void {
        ABKeyEventWrapper.jv_instance = new ABKeyEventWrapper().jinit_ABKeyEventWrapper_0();
    }
    VK_ENTER: i32 = 0;
    VK_BACK_SPACE: i32 = 0;
    VK_TAB: i32 = 0;
    VK_CANCEL: i32 = 0;
    VK_CLEAR: i32 = 0;
    VK_SHIFT: i32 = 0;
    VK_CONTROL: i32 = 0;
    VK_ALT: i32 = 0;
    VK_PAUSE: i32 = 0;
    VK_CAPS_LOCK: i32 = 0;
    VK_ESCAPE: i32 = 0;
    VK_SPACE: i32 = 0;
    VK_PAGE_UP: i32 = 0;
    VK_PAGE_DOWN: i32 = 0;
    VK_END: i32 = 0;
    VK_HOME: i32 = 0;
    VK_LEFT: i32 = 0;
    VK_UP: i32 = 0;
    VK_RIGHT: i32 = 0;
    VK_DOWN: i32 = 0;
    VK_COMMA: i32 = 0;
    VK_MINUS: i32 = 0;
    VK_PERIOD: i32 = 0;
    VK_SLASH: i32 = 0;
    VK_0: i32 = 0;
    VK_1: i32 = 0;
    VK_2: i32 = 0;
    VK_3: i32 = 0;
    VK_4: i32 = 0;
    VK_5: i32 = 0;
    VK_6: i32 = 0;
    VK_7: i32 = 0;
    VK_8: i32 = 0;
    VK_9: i32 = 0;
    VK_SEMICOLON: i32 = 0;
    VK_EQUALS: i32 = 0;
    VK_A: i32 = 0;
    VK_B: i32 = 0;
    VK_C: i32 = 0;
    VK_D: i32 = 0;
    VK_E: i32 = 0;
    VK_F: i32 = 0;
    VK_G: i32 = 0;
    VK_H: i32 = 0;
    VK_I: i32 = 0;
    VK_J: i32 = 0;
    VK_K: i32 = 0;
    VK_L: i32 = 0;
    VK_M: i32 = 0;
    VK_N: i32 = 0;
    VK_O: i32 = 0;
    VK_P: i32 = 0;
    VK_Q: i32 = 0;
    VK_R: i32 = 0;
    VK_S: i32 = 0;
    VK_T: i32 = 0;
    VK_U: i32 = 0;
    VK_V: i32 = 0;
    VK_W: i32 = 0;
    VK_X: i32 = 0;
    VK_Y: i32 = 0;
    VK_Z: i32 = 0;
    VK_OPEN_BRACKET: i32 = 0;
    VK_BACK_SLASH: i32 = 0;
    VK_CLOSE_BRACKET: i32 = 0;
    VK_NUMPAD0: i32 = 0;
    VK_NUMPAD1: i32 = 0;
    VK_NUMPAD2: i32 = 0;
    VK_NUMPAD3: i32 = 0;
    VK_NUMPAD4: i32 = 0;
    VK_NUMPAD5: i32 = 0;
    VK_NUMPAD6: i32 = 0;
    VK_NUMPAD7: i32 = 0;
    VK_NUMPAD8: i32 = 0;
    VK_NUMPAD9: i32 = 0;
    VK_MULTIPLY: i32 = 0;
    VK_ADD: i32 = 0;
    VK_SEPARATER: i32 = 0;
    VK_SEPARATOR: i32 = 0;
    VK_SUBTRACT: i32 = 0;
    VK_DECIMAL: i32 = 0;
    VK_DIVIDE: i32 = 0;
    VK_DELETE: i32 = 0;
    VK_NUM_LOCK: i32 = 0;
    VK_SCROLL_LOCK: i32 = 0;
    VK_F1: i32 = 0;
    VK_F2: i32 = 0;
    VK_F3: i32 = 0;
    VK_F4: i32 = 0;
    VK_F5: i32 = 0;
    VK_F6: i32 = 0;
    VK_F7: i32 = 0;
    VK_F8: i32 = 0;
    VK_F9: i32 = 0;
    VK_F10: i32 = 0;
    VK_F11: i32 = 0;
    VK_F12: i32 = 0;
    VK_F13: i32 = 0;
    VK_F14: i32 = 0;
    VK_F15: i32 = 0;
    VK_F16: i32 = 0;
    VK_F17: i32 = 0;
    VK_F18: i32 = 0;
    VK_F19: i32 = 0;
    VK_F20: i32 = 0;
    VK_F21: i32 = 0;
    VK_F22: i32 = 0;
    VK_F23: i32 = 0;
    VK_F24: i32 = 0;
    VK_PRINTSCREEN: i32 = 0;
    VK_INSERT: i32 = 0;
    VK_HELP: i32 = 0;
    VK_META: i32 = 0;
    VK_BACK_QUOTE: i32 = 0;
    VK_QUOTE: i32 = 0;
    VK_KP_UP: i32 = 0;
    VK_KP_DOWN: i32 = 0;
    VK_KP_LEFT: i32 = 0;
    VK_KP_RIGHT: i32 = 0;
    VK_DEAD_GRAVE: i32 = 0;
    VK_DEAD_ACUTE: i32 = 0;
    VK_DEAD_CIRCUMFLEX: i32 = 0;
    VK_DEAD_TILDE: i32 = 0;
    VK_DEAD_MACRON: i32 = 0;
    VK_DEAD_BREVE: i32 = 0;
    VK_DEAD_ABOVEDOT: i32 = 0;
    VK_DEAD_DIAERESIS: i32 = 0;
    VK_DEAD_ABOVERING: i32 = 0;
    VK_DEAD_DOUBLEACUTE: i32 = 0;
    VK_DEAD_CARON: i32 = 0;
    VK_DEAD_CEDILLA: i32 = 0;
    VK_DEAD_OGONEK: i32 = 0;
    VK_DEAD_IOTA: i32 = 0;
    VK_DEAD_VOICED_SOUND: i32 = 0;
    VK_DEAD_SEMIVOICED_SOUND: i32 = 0;
    VK_AMPERSAND: i32 = 0;
    VK_ASTERISK: i32 = 0;
    VK_QUOTEDBL: i32 = 0;
    VK_LESS: i32 = 0;
    VK_GREATER: i32 = 0;
    VK_BRACELEFT: i32 = 0;
    VK_BRACERIGHT: i32 = 0;
    VK_AT: i32 = 0;
    VK_COLON: i32 = 0;
    VK_CIRCUMFLEX: i32 = 0;
    VK_DOLLAR: i32 = 0;
    VK_EURO_SIGN: i32 = 0;
    VK_EXCLAMATION_MARK: i32 = 0;
    VK_INVERTED_EXCLAMATION_MARK: i32 = 0;
    VK_LEFT_PARENTHESIS: i32 = 0;
    VK_NUMBER_SIGN: i32 = 0;
    VK_PLUS: i32 = 0;
    VK_RIGHT_PARENTHESIS: i32 = 0;
    VK_UNDERSCORE: i32 = 0;
    VK_WINDOWS: i32 = 0;
    VK_CONTEXT_MENU: i32 = 0;
    VK_FINAL: i32 = 0;
    VK_CONVERT: i32 = 0;
    VK_NONCONVERT: i32 = 0;
    VK_ACCEPT: i32 = 0;
    VK_MODECHANGE: i32 = 0;
    VK_KANA: i32 = 0;
    VK_KANJI: i32 = 0;
    VK_ALPHANUMERIC: i32 = 0;
    VK_KATAKANA: i32 = 0;
    VK_HIRAGANA: i32 = 0;
    VK_FULL_WIDTH: i32 = 0;
    VK_HALF_WIDTH: i32 = 0;
    VK_ROMAN_CHARACTERS: i32 = 0;
    VK_ALL_CANDIDATES: i32 = 0;
    VK_PREVIOUS_CANDIDATE: i32 = 0;
    VK_CODE_INPUT: i32 = 0;
    VK_JAPANESE_KATAKANA: i32 = 0;
    VK_JAPANESE_HIRAGANA: i32 = 0;
    VK_JAPANESE_ROMAN: i32 = 0;
    VK_KANA_LOCK: i32 = 0;
    VK_INPUT_METHOD_ON_OFF: i32 = 0;
    VK_CUT: i32 = 0;
    VK_COPY: i32 = 0;
    VK_PASTE: i32 = 0;
    VK_UNDO: i32 = 0;
    VK_AGAIN: i32 = 0;
    VK_FIND: i32 = 0;
    VK_PROPS: i32 = 0;
    VK_STOP: i32 = 0;
    VK_COMPOSE: i32 = 0;
    VK_ALT_GRAPH: i32 = 0;
    VK_BEGIN: i32 = 0;
    VK_UNDEFINED: i32 = 0;

    jfields_ABKeyEventWrapper(): void {
    this.VK_ENTER = JKeyEvent.VK_ENTER;
    this.VK_BACK_SPACE = JKeyEvent.VK_BACK_SPACE;
    this.VK_TAB = JKeyEvent.VK_TAB;
    this.VK_CANCEL = JKeyEvent.VK_CANCEL;
    this.VK_CLEAR = JKeyEvent.VK_CLEAR;
    this.VK_SHIFT = JKeyEvent.VK_SHIFT;
    this.VK_CONTROL = JKeyEvent.VK_CONTROL;
    this.VK_ALT = JKeyEvent.VK_ALT;
    this.VK_PAUSE = JKeyEvent.VK_PAUSE;
    this.VK_CAPS_LOCK = JKeyEvent.VK_CAPS_LOCK;
    this.VK_ESCAPE = JKeyEvent.VK_ESCAPE;
    this.VK_SPACE = JKeyEvent.VK_SPACE;
    this.VK_PAGE_UP = JKeyEvent.VK_PAGE_UP;
    this.VK_PAGE_DOWN = JKeyEvent.VK_PAGE_DOWN;
    this.VK_END = JKeyEvent.VK_END;
    this.VK_HOME = JKeyEvent.VK_HOME;
    this.VK_LEFT = JKeyEvent.VK_LEFT;
    this.VK_UP = JKeyEvent.VK_UP;
    this.VK_RIGHT = JKeyEvent.VK_RIGHT;
    this.VK_DOWN = JKeyEvent.VK_DOWN;
    this.VK_COMMA = JKeyEvent.VK_COMMA;
    this.VK_MINUS = JKeyEvent.VK_MINUS;
    this.VK_PERIOD = JKeyEvent.VK_PERIOD;
    this.VK_SLASH = JKeyEvent.VK_SLASH;
    this.VK_0 = JKeyEvent.VK_0;
    this.VK_1 = JKeyEvent.VK_1;
    this.VK_2 = JKeyEvent.VK_2;
    this.VK_3 = JKeyEvent.VK_3;
    this.VK_4 = JKeyEvent.VK_4;
    this.VK_5 = JKeyEvent.VK_5;
    this.VK_6 = JKeyEvent.VK_6;
    this.VK_7 = JKeyEvent.VK_7;
    this.VK_8 = JKeyEvent.VK_8;
    this.VK_9 = JKeyEvent.VK_9;
    this.VK_SEMICOLON = JKeyEvent.VK_SEMICOLON;
    this.VK_EQUALS = JKeyEvent.VK_EQUALS;
    this.VK_A = JKeyEvent.VK_A;
    this.VK_B = JKeyEvent.VK_B;
    this.VK_C = JKeyEvent.VK_C;
    this.VK_D = JKeyEvent.VK_D;
    this.VK_E = JKeyEvent.VK_E;
    this.VK_F = JKeyEvent.VK_F;
    this.VK_G = JKeyEvent.VK_G;
    this.VK_H = JKeyEvent.VK_H;
    this.VK_I = JKeyEvent.VK_I;
    this.VK_J = JKeyEvent.VK_J;
    this.VK_K = JKeyEvent.VK_K;
    this.VK_L = JKeyEvent.VK_L;
    this.VK_M = JKeyEvent.VK_M;
    this.VK_N = JKeyEvent.VK_N;
    this.VK_O = JKeyEvent.VK_O;
    this.VK_P = JKeyEvent.VK_P;
    this.VK_Q = JKeyEvent.VK_Q;
    this.VK_R = JKeyEvent.VK_R;
    this.VK_S = JKeyEvent.VK_S;
    this.VK_T = JKeyEvent.VK_T;
    this.VK_U = JKeyEvent.VK_U;
    this.VK_V = JKeyEvent.VK_V;
    this.VK_W = JKeyEvent.VK_W;
    this.VK_X = JKeyEvent.VK_X;
    this.VK_Y = JKeyEvent.VK_Y;
    this.VK_Z = JKeyEvent.VK_Z;
    this.VK_OPEN_BRACKET = JKeyEvent.VK_OPEN_BRACKET;
    this.VK_BACK_SLASH = JKeyEvent.VK_BACK_SLASH;
    this.VK_CLOSE_BRACKET = JKeyEvent.VK_CLOSE_BRACKET;
    this.VK_NUMPAD0 = JKeyEvent.VK_NUMPAD0;
    this.VK_NUMPAD1 = JKeyEvent.VK_NUMPAD1;
    this.VK_NUMPAD2 = JKeyEvent.VK_NUMPAD2;
    this.VK_NUMPAD3 = JKeyEvent.VK_NUMPAD3;
    this.VK_NUMPAD4 = JKeyEvent.VK_NUMPAD4;
    this.VK_NUMPAD5 = JKeyEvent.VK_NUMPAD5;
    this.VK_NUMPAD6 = JKeyEvent.VK_NUMPAD6;
    this.VK_NUMPAD7 = JKeyEvent.VK_NUMPAD7;
    this.VK_NUMPAD8 = JKeyEvent.VK_NUMPAD8;
    this.VK_NUMPAD9 = JKeyEvent.VK_NUMPAD9;
    this.VK_MULTIPLY = JKeyEvent.VK_MULTIPLY;
    this.VK_ADD = JKeyEvent.VK_ADD;
    this.VK_SEPARATER = JKeyEvent.VK_SEPARATER;
    this.VK_SEPARATOR = JKeyEvent.VK_SEPARATOR;
    this.VK_SUBTRACT = JKeyEvent.VK_SUBTRACT;
    this.VK_DECIMAL = JKeyEvent.VK_DECIMAL;
    this.VK_DIVIDE = JKeyEvent.VK_DIVIDE;
    this.VK_DELETE = JKeyEvent.VK_DELETE;
    this.VK_NUM_LOCK = JKeyEvent.VK_NUM_LOCK;
    this.VK_SCROLL_LOCK = JKeyEvent.VK_SCROLL_LOCK;
    this.VK_F1 = JKeyEvent.VK_F1;
    this.VK_F2 = JKeyEvent.VK_F2;
    this.VK_F3 = JKeyEvent.VK_F3;
    this.VK_F4 = JKeyEvent.VK_F4;
    this.VK_F5 = JKeyEvent.VK_F5;
    this.VK_F6 = JKeyEvent.VK_F6;
    this.VK_F7 = JKeyEvent.VK_F7;
    this.VK_F8 = JKeyEvent.VK_F8;
    this.VK_F9 = JKeyEvent.VK_F9;
    this.VK_F10 = JKeyEvent.VK_F10;
    this.VK_F11 = JKeyEvent.VK_F11;
    this.VK_F12 = JKeyEvent.VK_F12;
    this.VK_F13 = JKeyEvent.VK_F13;
    this.VK_F14 = JKeyEvent.VK_F14;
    this.VK_F15 = JKeyEvent.VK_F15;
    this.VK_F16 = JKeyEvent.VK_F16;
    this.VK_F17 = JKeyEvent.VK_F17;
    this.VK_F18 = JKeyEvent.VK_F18;
    this.VK_F19 = JKeyEvent.VK_F19;
    this.VK_F20 = JKeyEvent.VK_F20;
    this.VK_F21 = JKeyEvent.VK_F21;
    this.VK_F22 = JKeyEvent.VK_F22;
    this.VK_F23 = JKeyEvent.VK_F23;
    this.VK_F24 = JKeyEvent.VK_F24;
    this.VK_PRINTSCREEN = JKeyEvent.VK_PRINTSCREEN;
    this.VK_INSERT = JKeyEvent.VK_INSERT;
    this.VK_HELP = JKeyEvent.VK_HELP;
    this.VK_META = JKeyEvent.VK_META;
    this.VK_BACK_QUOTE = JKeyEvent.VK_BACK_QUOTE;
    this.VK_QUOTE = JKeyEvent.VK_QUOTE;
    this.VK_KP_UP = JKeyEvent.VK_KP_UP;
    this.VK_KP_DOWN = JKeyEvent.VK_KP_DOWN;
    this.VK_KP_LEFT = JKeyEvent.VK_KP_LEFT;
    this.VK_KP_RIGHT = JKeyEvent.VK_KP_RIGHT;
    this.VK_DEAD_GRAVE = JKeyEvent.VK_DEAD_GRAVE;
    this.VK_DEAD_ACUTE = JKeyEvent.VK_DEAD_ACUTE;
    this.VK_DEAD_CIRCUMFLEX = JKeyEvent.VK_DEAD_CIRCUMFLEX;
    this.VK_DEAD_TILDE = JKeyEvent.VK_DEAD_TILDE;
    this.VK_DEAD_MACRON = JKeyEvent.VK_DEAD_MACRON;
    this.VK_DEAD_BREVE = JKeyEvent.VK_DEAD_BREVE;
    this.VK_DEAD_ABOVEDOT = JKeyEvent.VK_DEAD_ABOVEDOT;
    this.VK_DEAD_DIAERESIS = JKeyEvent.VK_DEAD_DIAERESIS;
    this.VK_DEAD_ABOVERING = JKeyEvent.VK_DEAD_ABOVERING;
    this.VK_DEAD_DOUBLEACUTE = JKeyEvent.VK_DEAD_DOUBLEACUTE;
    this.VK_DEAD_CARON = JKeyEvent.VK_DEAD_CARON;
    this.VK_DEAD_CEDILLA = JKeyEvent.VK_DEAD_CEDILLA;
    this.VK_DEAD_OGONEK = JKeyEvent.VK_DEAD_OGONEK;
    this.VK_DEAD_IOTA = JKeyEvent.VK_DEAD_IOTA;
    this.VK_DEAD_VOICED_SOUND = JKeyEvent.VK_DEAD_VOICED_SOUND;
    this.VK_DEAD_SEMIVOICED_SOUND = JKeyEvent.VK_DEAD_SEMIVOICED_SOUND;
    this.VK_AMPERSAND = JKeyEvent.VK_AMPERSAND;
    this.VK_ASTERISK = JKeyEvent.VK_ASTERISK;
    this.VK_QUOTEDBL = JKeyEvent.VK_QUOTEDBL;
    this.VK_LESS = JKeyEvent.VK_LESS;
    this.VK_GREATER = JKeyEvent.VK_GREATER;
    this.VK_BRACELEFT = JKeyEvent.VK_BRACELEFT;
    this.VK_BRACERIGHT = JKeyEvent.VK_BRACERIGHT;
    this.VK_AT = JKeyEvent.VK_AT;
    this.VK_COLON = JKeyEvent.VK_COLON;
    this.VK_CIRCUMFLEX = JKeyEvent.VK_CIRCUMFLEX;
    this.VK_DOLLAR = JKeyEvent.VK_DOLLAR;
    this.VK_EURO_SIGN = JKeyEvent.VK_EURO_SIGN;
    this.VK_EXCLAMATION_MARK = JKeyEvent.VK_EXCLAMATION_MARK;
    this.VK_INVERTED_EXCLAMATION_MARK = JKeyEvent.VK_INVERTED_EXCLAMATION_MARK;
    this.VK_LEFT_PARENTHESIS = JKeyEvent.VK_LEFT_PARENTHESIS;
    this.VK_NUMBER_SIGN = JKeyEvent.VK_NUMBER_SIGN;
    this.VK_PLUS = JKeyEvent.VK_PLUS;
    this.VK_RIGHT_PARENTHESIS = JKeyEvent.VK_RIGHT_PARENTHESIS;
    this.VK_UNDERSCORE = JKeyEvent.VK_UNDERSCORE;
    this.VK_WINDOWS = JKeyEvent.VK_WINDOWS;
    this.VK_CONTEXT_MENU = JKeyEvent.VK_CONTEXT_MENU;
    this.VK_FINAL = JKeyEvent.VK_FINAL;
    this.VK_CONVERT = JKeyEvent.VK_CONVERT;
    this.VK_NONCONVERT = JKeyEvent.VK_NONCONVERT;
    this.VK_ACCEPT = JKeyEvent.VK_ACCEPT;
    this.VK_MODECHANGE = JKeyEvent.VK_MODECHANGE;
    this.VK_KANA = JKeyEvent.VK_KANA;
    this.VK_KANJI = JKeyEvent.VK_KANJI;
    this.VK_ALPHANUMERIC = JKeyEvent.VK_ALPHANUMERIC;
    this.VK_KATAKANA = JKeyEvent.VK_KATAKANA;
    this.VK_HIRAGANA = JKeyEvent.VK_HIRAGANA;
    this.VK_FULL_WIDTH = JKeyEvent.VK_FULL_WIDTH;
    this.VK_HALF_WIDTH = JKeyEvent.VK_HALF_WIDTH;
    this.VK_ROMAN_CHARACTERS = JKeyEvent.VK_ROMAN_CHARACTERS;
    this.VK_ALL_CANDIDATES = JKeyEvent.VK_ALL_CANDIDATES;
    this.VK_PREVIOUS_CANDIDATE = JKeyEvent.VK_PREVIOUS_CANDIDATE;
    this.VK_CODE_INPUT = JKeyEvent.VK_CODE_INPUT;
    this.VK_JAPANESE_KATAKANA = JKeyEvent.VK_JAPANESE_KATAKANA;
    this.VK_JAPANESE_HIRAGANA = JKeyEvent.VK_JAPANESE_HIRAGANA;
    this.VK_JAPANESE_ROMAN = JKeyEvent.VK_JAPANESE_ROMAN;
    this.VK_KANA_LOCK = JKeyEvent.VK_KANA_LOCK;
    this.VK_INPUT_METHOD_ON_OFF = JKeyEvent.VK_INPUT_METHOD_ON_OFF;
    this.VK_CUT = JKeyEvent.VK_CUT;
    this.VK_COPY = JKeyEvent.VK_COPY;
    this.VK_PASTE = JKeyEvent.VK_PASTE;
    this.VK_UNDO = JKeyEvent.VK_UNDO;
    this.VK_AGAIN = JKeyEvent.VK_AGAIN;
    this.VK_FIND = JKeyEvent.VK_FIND;
    this.VK_PROPS = JKeyEvent.VK_PROPS;
    this.VK_STOP = JKeyEvent.VK_STOP;
    this.VK_COMPOSE = JKeyEvent.VK_COMPOSE;
    this.VK_ALT_GRAPH = JKeyEvent.VK_ALT_GRAPH;
    this.VK_BEGIN = JKeyEvent.VK_BEGIN;
    this.VK_UNDEFINED = JKeyEvent.VK_UNDEFINED;
    }

    jinit_ABKeyEventWrapper_0(): ABKeyEventWrapper {
        super.jinit_JObject_0();
        this.jfields_ABKeyEventWrapper();
        return this;
    }
    

    static getInstance(): ABKeyEventWrapper | null {
        return ABKeyEventWrapper.instance;
    }
}

