import { useEffect, useRef, useState } from "react";
import { Check, Copy, ImagePlus, Link2, RefreshCw, Upload, X } from "lucide-react";
import { uploadImage } from "../services/cloudinaryService";

export default function ImageUploader() {
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [preview, setPreview] = useState("");
    const [dragActive, setDragActive] = useState(false);
    const [copied, setCopied] = useState(false);
    const inputRef = useRef(null);

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const uploadFile = async (file) => {
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("يرجى اختيار ملف صورة صالح");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("يجب أن يكون حجم الصورة أقل من 5 ميجابايت");
            return;
        }

        setError("");
        setImage(null);
        setCopied(false);
        setLoading(true);

        if (preview) URL.revokeObjectURL(preview);
        setPreview(URL.createObjectURL(file));

        try {
            const result = await uploadImage(file);
            setImage(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleUpload = (event) => {
        uploadFile(event.target.files?.[0]);
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setDragActive(false);
        uploadFile(event.dataTransfer.files?.[0]);
    };

    const copyUrl = async () => {
        if (!image?.url) return;

        await navigator.clipboard.writeText(image.url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
    };

    const resetUploader = () => {
        if (preview) URL.revokeObjectURL(preview);
        setPreview("");
        setImage(null);
        setError("");
        setCopied(false);
        if (inputRef.current) inputRef.current.value = "";
    };

    return (
        <section className="min-h-[calc(100vh-84px)] w-full bg-[var(--surface-offwhite)] px-4 py-16 sm:px-6 lg:py-20 text-[var(--text-primary)]">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8 text-center sm:mb-10">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-accent)] shadow-[0_12px_30px_rgba(241,255,57,0.28)]">
                        <ImagePlus className="h-6 w-6" />
                    </div>
                    <p className="mb-2 text-xs font-black uppercase tracking-[0.24em] text-[var(--brand-orange)]">
                        DAFFA Media
                    </p>
                    <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                        رفع صورة جديدة
                    </h1>
                </div>

                <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
                    <div
                        onDragEnter={(event) => {
                            event.preventDefault();
                            setDragActive(true);
                        }}
                        onDragOver={(event) => event.preventDefault()}
                        onDragLeave={(event) => {
                            if (!event.currentTarget.contains(event.relatedTarget)) setDragActive(false);
                        }}
                        onDrop={handleDrop}
                        className={`relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[28px] border-2 border-dashed p-5 transition-all sm:min-h-[500px] sm:p-8 ${
                            dragActive
                                ? "border-[var(--brand-orange)] bg-[var(--brand-accent-soft)] scale-[1.01]"
                                : "border-[#C7D5E3] bg-white"
                        }`}
                    >
                        {preview ? (
                            <>
                                <img
                                    src={image?.url || preview}
                                    alt="معاينة الصورة"
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#07182c]/80 via-transparent to-transparent" />

                                {loading && (
                                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#07182c]/55 backdrop-blur-sm">
                                        <div className="flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-black text-[var(--text-primary)] shadow-xl">
                                            <RefreshCw className="h-5 w-5 animate-spin" />
                                            جارٍ رفع الصورة...
                                        </div>
                                    </div>
                                )}

                                <button
                                    type="button"
                                    onClick={resetUploader}
                                    disabled={loading}
                                    className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[var(--text-primary)] shadow-lg transition hover:scale-105 disabled:opacity-50"
                                    aria-label="إزالة الصورة"
                                >
                                    <X className="h-5 w-5" />
                                </button>

                                {image && (
                                    <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between rounded-2xl bg-white/95 px-4 py-3 text-[var(--text-primary)] shadow-xl backdrop-blur-md">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[var(--success)]">
                                                <Check className="h-5 w-5" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-black">تم رفع الصورة بنجاح</p>
                                                <p className="truncate text-xs text-[var(--text-secondary)]">
                                                    {image.width} × {image.height} · {image.format?.toUpperCase()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <button
                                type="button"
                                onClick={() => inputRef.current?.click()}
                                className="group flex w-full max-w-md flex-col items-center text-center"
                            >
                                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-[24px] bg-[var(--brand-secondary-soft)] text-[var(--bg-page)] transition duration-300 group-hover:-translate-y-1 group-hover:bg-[var(--brand-accent)]">
                                    <Upload className="h-9 w-9" />
                                </div>
                                <h2 className="text-xl font-black sm:text-2xl">اسحب الصورة إلى هنا</h2>
                                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                                    أو اضغط للاختيار من جهازك
                                </p>
                                <span className="mt-5 rounded-full bg-[var(--bg-page)] px-5 py-2.5 text-sm font-black text-white">
                                    اختيار صورة
                                </span>
                                <p className="mt-4 text-xs font-bold text-slate-400">
                                    JPG أو PNG أو WEBP · حتى 5 ميجابايت
                                </p>
                            </button>
                        )}

                        <input
                            ref={inputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleUpload}
                            disabled={loading}
                            className="sr-only"
                        />
                    </div>

                    <aside className="rounded-[28px] border border-[#DCE5EE] bg-white p-5 shadow-[0_18px_50px_rgba(16,45,85,0.08)] sm:p-6">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-black uppercase tracking-widest text-slate-400">
                                    نتيجة الرفع
                                </p>
                                <h2 className="mt-1 text-xl font-black">رابط الصورة</h2>
                            </div>
                            {image && (
                                <span className="flex h-9 items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 text-xs font-black text-[var(--success)]">
                                    <Check className="h-4 w-4" />
                                    جاهز
                                </span>
                            )}
                        </div>

                        {error ? (
                            <div className="rounded-2xl border border-red-100 bg-[var(--error-bg)] p-4 text-sm font-bold leading-relaxed text-[var(--error)]">
                                {error}
                            </div>
                        ) : image ? (
                            <div className="space-y-5">
                                <div>
                                    <label className="mb-2 block text-xs font-black text-[var(--text-secondary)]">
                                        الرابط المباشر
                                    </label>
                                    <div className="flex items-center gap-2 rounded-2xl border border-[#DCE5EE] bg-[var(--surface-offwhite)] p-2">
                                        <Link2 className="ml-1 h-4 w-4 shrink-0 text-slate-400" />
                                        <input
                                            value={image.url}
                                            readOnly
                                            onFocus={(event) => event.target.select()}
                                            className="min-w-0 flex-1 bg-transparent text-xs text-[var(--text-primary)] outline-none"
                                            dir="ltr"
                                        />
                                        <button
                                            type="button"
                                            onClick={copyUrl}
                                            className={`flex h-10 shrink-0 items-center gap-2 rounded-xl px-3 text-xs font-black transition ${
                                                copied
                                                    ? "bg-[#DCFCE7] text-[var(--success)]"
                                                    : "bg-[var(--bg-page)] text-white hover:bg-[var(--bg-page-hover)]"
                                            }`}
                                        >
                                            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                            {copied ? "تم النسخ" : "نسخ"}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-black text-[var(--text-secondary)]">
                                        معرف الصورة
                                    </label>
                                    <code className="block w-full break-all rounded-2xl bg-[#F1F5F9] px-4 py-3 text-xs text-slate-600" dir="ltr">
                                        {image.publicId}
                                    </code>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => inputRef.current?.click()}
                                    disabled={loading}
                                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#DCE5EE] py-3 text-sm font-black text-[var(--bg-page)] transition hover:border-[var(--bg-page)] hover:bg-[var(--brand-secondary-soft)]"
                                >
                                    <RefreshCw className="h-4 w-4" />
                                    اختيار صورة أخرى
                                </button>
                            </div>
                        ) : (
                            <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[#DCE5EE] bg-[var(--surface-offwhite)] px-6 text-center">
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm">
                                    <Link2 className="h-5 w-5" />
                                </div>
                                <p className="text-sm font-black text-[var(--text-primary)]">بانتظار رفع الصورة</p>
                                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                                    سيظهر الرابط ومعرّف الصورة هنا بعد اكتمال الرفع.
                                </p>
                            </div>
                        )}
                    </aside>
                </div>
            </div>
        </section>
    );
}