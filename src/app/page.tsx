"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import HomepageImage1 from "@/components/images/homepage-image-1";
import HomepageImage2 from "@/components/images/homepage-image-2";
import { ImageUploader } from "@/components/ImageUploader";
import { ProcessingLoader } from "@/components/ProcessingLoader";
import { ImageCompareResult } from "@/components/ImageCompareResult";
import { ProcessingError } from "@/components/ProcessingError";
import { fileToDataUrl, processImageBackground } from "@/lib/backgroundRemoval";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [originalImageDataUrl, setOriginalImageDataUrl] = useState<
    string | null
  >(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // 清理URL对象，防止内存泄漏
  useEffect(() => {
    return () => {
      if (processedImage && processedImage.startsWith("blob:")) {
        URL.revokeObjectURL(processedImage);
      }
    };
  }, [processedImage]);

  const handleFileChange = async (file: File | null) => {
    try {
      // 清理之前的状态
      setIsLoading(false);
      if (processedImage && processedImage.startsWith("blob:")) {
        URL.revokeObjectURL(processedImage);
        setProcessedImage(null);
      }
      setOriginalImageDataUrl(null);

      if (!file) {
        setSelectedImage(null);
        return;
      }

      // 将文件转换为 Data URL (不会过期)
      const dataUrl = await fileToDataUrl(file);
      setSelectedImage(file);
      setOriginalImageDataUrl(dataUrl);
      setIsLoading(true);

      try {
        // 处理图片
        const processedUrl = await processImageBackground(
          file,
        );
        setProcessedImage(processedUrl);
      } catch (e) {
        console.error("背景移除失败:", e);
        toast.error("背景移除失败，请检查图片或稍后再试。");
      } finally {
        setIsLoading(false);
      }
    } catch (err) {
      console.error("处理图片时出错:", err);
      toast.error("处理图片时出错，请重试。");
      setIsLoading(false);
    }
  };

  const resetSelection = () => {
    handleFileChange(null);
  };

  return (
    <div className="mx-auto max-w-3xl px-4">
      <div className="mx-auto mt-6 max-w-lg md:mt-10">
        <h1 className="text-center font-dingtalk text-4xl font-bold md:text-5xl">
          智能移除图片背景
          <br /> 一键完成
        </h1>
        <p className="mx-auto mt-6 max-w-md text-balance text-center leading-snug md:text-lg md:leading-snug">
          上传一张<strong>图片</strong>，即可移除背景并下载。
        </p>

        <div className="relative mx-auto mt-20 max-w-md px-4 md:mt-16">
          <div className="pointer-events-none absolute left-[-40px] top-[-185px] flex w-[200px] items-center md:-left-[calc(min(30vw,350px))] md:-top-20 md:w-[390px]">
            <HomepageImage1 />
          </div>
          <div className="pointer-events-none absolute right-[20px] top-[-110px] flex w-[70px] justify-center md:-right-[calc(min(30vw,350px))] md:-top-5 md:w-[390px]">
            <HomepageImage2 />
          </div>

          {!originalImageDataUrl && !isLoading ? (
            <ImageUploader onImageSelected={handleFileChange} />
          ) : (
            <>
              {/* 加载中 */}
              {isLoading && <ProcessingLoader />}

              {/* 处理结果 */}
              {!isLoading && processedImage && originalImageDataUrl && (
                <ImageCompareResult
                  originalImage={originalImageDataUrl}
                  processedImage={processedImage}
                  fileName={selectedImage?.name}
                  onReset={resetSelection}
                />
              )}

              {/* 处理失败 */}
              {!isLoading && !processedImage && originalImageDataUrl && (
                <ProcessingError
                  imageUrl={originalImageDataUrl}
                  onReset={resetSelection}
                />
              )}
            </>
          )}
        </div>
      </div>

      <section className="mx-auto mt-20 max-w-2xl text-gray-900/75 md:my-24">
        <h2 className="text-center text-xl font-bold text-gray-900">
          三步拿到透明底图片
        </h2>
        <ol className="mt-8 grid gap-6 text-sm leading-relaxed md:grid-cols-3">
          <li>
            <h3 className="mb-1 font-bold text-gray-900">1. 选一张图片</h3>
            点击按钮选择，或者直接把图片拖进来。主体清晰、和背景有明显区分的照片效果最好。
          </li>
          <li>
            <h3 className="mb-1 font-bold text-gray-900">2. 等 AI 处理</h3>
            第一次使用要先下载识别模型，会慢一些，之后就快了。处理时请不要关闭页面。
          </li>
          <li>
            <h3 className="mb-1 font-bold text-gray-900">3. 对比并下载</h3>
            拖动滑块对比处理前后的效果，满意就下载，用在头像、商品图或海报里。
          </li>
        </ol>
        <p className="mt-8 text-center text-sm">
          抠图全程在你的浏览器里完成，图片不会上传到服务器，也不用注册账号。
        </p>
      </section>
    </div>
  );
}
