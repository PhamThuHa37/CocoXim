import { useState } from 'react';
import { CAMPAIGN_SLOGAN } from '../data/products';
import {
  AmbientSnowflakes,
  FrostCorner,
  SnowDriftCap,
} from './ChristmasEffects';

const CAMPAIGN_POSTER_URL =
  '/assets/aistudio/848120285_1548213654010035_5582983482296186820_n_4d91e538.jpg';

export function CampaignSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="chien-dich"
      className="relative scroll-mt-16 overflow-hidden bg-[#FFFDF6] py-20 sm:py-28"
    >
      <AmbientSnowflakes color="#167442" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Official Campaign Visual */}
          <div className="relative overflow-hidden rounded-[28px] bg-[#EAF6EE] shadow-[0_18px_48px_rgba(7,91,55,0.10)] lg:col-span-6">
            <FrostCorner position="tl" className="h-16 w-16 opacity-60" />
            <FrostCorner position="br" className="h-16 w-16 opacity-55" />
            <SnowDriftCap
              variant="corner"
              className="pointer-events-none absolute right-5 top-0 z-20 w-24 opacity-85"
            />
            {!imgError ? (
              <img
                src={CAMPAIGN_POSTER_URL}
                alt="COCOXIM — Từ tinh hoa dừa Bến Tre đến thương hiệu nước dừa số 1 Việt Nam"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="block h-auto w-full object-contain"
              />
            ) : (
              <div
                className="aspect-[4/5] w-full"
                style={{
                  background:
                    'linear-gradient(135deg, #167442 0%, #075B37 100%)',
                }}
              />
            )}
          </div>

          {/* Right: Campaign Story Prose */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <h2 className="text-balance text-[clamp(1.85rem,3.6vw,2.85rem)] font-extrabold leading-[1.14] tracking-tight text-[#075B37]">
              {CAMPAIGN_SLOGAN}
            </h2>

            <div className="mt-6 space-y-5 text-[15px] leading-[1.75] text-[#2F4A3B] sm:text-base">
              <p>
                Từ vùng đất Bến Tre - nơi được biết đến với những vườn dừa xanh
                ngát, COCOXIM mang đến sản phẩm nước dừa nguyên chất với hương
                vị thanh mát, tự nhiên từ trái dừa Việt Nam.
              </p>
              <p>
                Với chiến dịch “Đậm vị xứ Dừa, chọn COCOXIM”, chúng tôi mong
                muốn lan tỏa hương vị đặc trưng của dừa Bến Tre, đồng thời đưa
                COCOXIM trở thành lựa chọn quen thuộc của người tiêu dùng trong
                những khoảnh khắc cần một thức uống giải khát an toàn, mát lạnh
                và tiện lợi.
              </p>
              <p>
                Không chỉ đơn thuần là một thức uống, mỗi hộp nước dừa COCOXIM
                còn mang theo hương vị đặc trưng của vùng đất xứ Dừa, góp phần
                đưa những giá trị từ trái dừa Việt đến gần hơn với người tiêu
                dùng.
              </p>
            </div>

            <div className="mt-8 border-t border-[#075B37]/15 pt-5">
              <p className="text-sm font-extrabold tracking-[0.06em] text-[#795438]">
                ĐẬM VỊ XỨ DỪA, CHỌN COCOXIM.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
