import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PhotoProps } from "../types";

const PolaroidPhoto: React.FC<PhotoProps> = ({ photo, onDragEnd }) => {
	const [isDeveloping, setIsDeveloping] = useState(true);

	useEffect(() => {
		// 4秒后完成显影
		const timer = setTimeout(() => {
			setIsDeveloping(false);
		}, 4000);

		return () => clearTimeout(timer);
	}, []);

	const handleDragEnd = (event: any, info: any) => {
		console.log(event);
		const newX = photo.x + info.offset.x;
		const newY = photo.y + info.offset.y;
		onDragEnd(photo.id, newX, newY);
	};

	return (
		<motion.div
			className="absolute z-10 polaroid-container cursor-grab active:cursor-grabbing"
			initial={{
				y: photo.y + 100,
				x: photo.x,
				scale: 0.8,
				opacity: 0,
				rotate: 0,
			}}
			animate={{
				y: photo.y,
				x: photo.x,
				scale: 1,
				opacity: 1,
				rotate: photo.rotation,
			}}
			transition={{
				duration: 1.5,
				ease: "easeOut",
			}}
			drag
			dragMomentum={false}
			onDragEnd={handleDragEnd}
			whileDrag={{ scale: 1.05, rotate: 0 }}
			style={{
				width: "280px",
				height: "320px",
			}}
		>
			{/* 照片区域 */}
			<div
				className="relative overflow-hidden rounded-4"
				style={{ height: "240px" }}
			>
				<motion.img
					src={photo.imageData}
					alt={photo.caption}
					className="polaroid-image w-full h-full object-cover"
					initial={{
						filter: "blur(12px) brightness(1.8) grayscale(0.8) sepia(0.3)",
					}}
					animate={{
						filter: isDeveloping
							? "blur(12px) brightness(1.8) grayscale(0.8) sepia(0.3)"
							: "blur(0px) brightness(1) grayscale(0) sepia(0)",
					}}
					transition={{
						duration: 4,
						ease: "easeOut",
					}}
				/>

				{/* 显影提示 */}
				<AnimatePresence>
					{isDeveloping && (
						<motion.div
							className="developing-overlay"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.5 }}
						>
							<div className="text-center">
								<div className="text-xl font-serif mb-2">Developing...</div>
								<div className="text-sm opacity-75">Photo is developing</div>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</div>

			{/* 标题区域 */}
			<div className="polaroid-caption mt-4 px-2">{photo.caption}</div>

			{/* 日期 */}
			<div className="photo-date">
				{new Date(photo.timestamp).toLocaleDateString("en-US", {
					year: "numeric",
					month: "short",
					day: "numeric",
				})}
			</div>

			{/* 装饰性边框 */}
			<div className="absolute inset-0 border-2 border-white rounded-lg pointer-events-none" />
			<div className="absolute inset-1 border border-gray-200 rounded pointer-events-none" />
		</motion.div>
	);
};

export default PolaroidPhoto;
